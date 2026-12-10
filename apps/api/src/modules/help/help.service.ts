import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AdminNotificationsService } from '../admin-notifications/admin-notifications.service';
import { HelpCategory, QueryStatus } from '@experiencestays/database';
import { CreateHelpQueryDto } from './dto/create-help-query.dto';
import { CreateHelpArticleDto } from './dto/create-help-article.dto';
import { UpdateQueryStatusDto } from './dto/update-query-status.dto';
import * as crypto from 'crypto';

@Injectable()
export class HelpService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly adminNotifications: AdminNotificationsService,
  ) {}

  /**
   * Helper: Generates unique human-readable query reference code
   * Format: QRY-YYYYMMDD-XXXX
   */
  private generateReferenceNumber(): string {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
    const rand = crypto.randomInt(1000, 9999).toString();
    return `QRY-${dateStr}-${rand}`;
  }

  /**
   * Helper: Converts title to url-safe slug
   */
  private slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /**
   * Public: Retrieve published articles, filterable by category and search keyword
   */
  async getArticles(category?: HelpCategory, search?: string) {
    // If no articles exist yet in the database, seed default articles
    const totalCount = await this.prisma.helpArticle.count();
    if (totalCount === 0) {
      try {
        await this.seedDefaultArticles();
      } catch (err: any) {
        if (err?.code !== 'P2002') throw err;
      }
    }

    const whereClause: any = { isPublished: true };

    if (category) {
      whereClause.category = category;
    }

    if (search && search.trim()) {
      const q = search.trim();
      whereClause.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { excerpt: { contains: q, mode: 'insensitive' } },
        { content: { contains: q, mode: 'insensitive' } },
      ];
    }

    return this.prisma.helpArticle.findMany({
      where: whereClause,
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  /**
   * Public: Retrieve single article by slug
   */
  async getArticleBySlug(slug: string) {
    const article = await this.prisma.helpArticle.findUnique({
      where: { slug },
    });

    if (!article || !article.isPublished) {
      throw new NotFoundException('Help guide or article not found');
    }

    // Increment views count asynchronously
    await this.prisma.helpArticle.update({
      where: { id: article.id },
      data: { viewsCount: { increment: 1 } },
    });

    return article;
  }

  /**
   * Public: Submit user inbound help query
   */
  async submitQuery(dto: CreateHelpQueryDto, userId?: string) {
    let refNum = this.generateReferenceNumber();

    // Ensure uniqueness
    let query: any;
    for (let attempt = 0; attempt < 5; attempt++) {
      const candidateRef = this.generateReferenceNumber();
      try {
        query = await this.prisma.helpQuery.create({
          data: {
            referenceNumber: candidateRef,
            userId: userId || null,
            name: dto.name.trim(),
            email: dto.email.trim().toLowerCase(),
            phone: dto.phone ? dto.phone.trim() : null,
            category: dto.category,
            subject: dto.subject.trim(),
            message: dto.message.trim(),
            status: QueryStatus.UNREAD,
          },
        });
        break;
      } catch (err: any) {
        if (err?.code === 'P2002' && attempt < 4) {
          continue;
        }
        throw err;
      }
    }

    await this.adminNotifications.createNotification({
      type: 'NEW_QUERY',
      title: `New Query: ${query.subject}`,
      subtitle: `${query.name} (${query.referenceNumber})`,
      href: '/admin/help-center/queries',
    });

    return {
      referenceNumber: query.referenceNumber,
      createdAt: query.createdAt,
    };
  }

  /**
   * Admin: List all articles (published & drafts)
   */
  async getAdminArticles(category?: HelpCategory, search?: string) {
    const whereClause: any = {};

    if (category) {
      whereClause.category = category;
    }

    if (search && search.trim()) {
      const q = search.trim();
      whereClause.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { excerpt: { contains: q, mode: 'insensitive' } },
      ];
    }

    return this.prisma.helpArticle.findMany({
      where: whereClause,
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  /**
   * Admin: Create new article
   */
  async createArticle(dto: CreateHelpArticleDto) {
    let slug = dto.slug ? this.slugify(dto.slug) : this.slugify(dto.title);

    const existingSlug = await this.prisma.helpArticle.findUnique({
      where: { slug },
    });
    if (existingSlug) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    return this.prisma.helpArticle.create({
      data: {
        title: dto.title.trim(),
        slug,
        category: dto.category,
        coverImage: dto.coverImage.trim(),
        excerpt: dto.excerpt.trim(),
        content: dto.content.trim(),
        readingTime: dto.readingTime || 3,
        isPublished: dto.isPublished ?? true,
        displayOrder: dto.displayOrder || 0,
      },
    });
  }

  /**
   * Admin: Update article
   */
  async updateArticle(id: string, dto: Partial<CreateHelpArticleDto>) {
    const article = await this.prisma.helpArticle.findUnique({ where: { id } });
    if (!article) {
      throw new NotFoundException('Help article not found');
    }

    let slug = article.slug;
    if (dto.slug && dto.slug !== article.slug) {
      slug = this.slugify(dto.slug);
      const existingSlug = await this.prisma.helpArticle.findUnique({ where: { slug } });
      if (existingSlug && existingSlug.id !== id) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }
    }

    return this.prisma.helpArticle.update({
      where: { id },
      data: {
        title: dto.title !== undefined ? dto.title.trim() : undefined,
        slug,
        category: dto.category !== undefined ? dto.category : undefined,
        coverImage: dto.coverImage !== undefined ? dto.coverImage.trim() : undefined,
        excerpt: dto.excerpt !== undefined ? dto.excerpt.trim() : undefined,
        content: dto.content !== undefined ? dto.content.trim() : undefined,
        readingTime: dto.readingTime !== undefined ? dto.readingTime : undefined,
        isPublished: dto.isPublished !== undefined ? dto.isPublished : undefined,
        displayOrder: dto.displayOrder !== undefined ? dto.displayOrder : undefined,
      },
    });
  }

  /**
   * Admin: Delete article
   */
  async deleteArticle(id: string) {
    const article = await this.prisma.helpArticle.findUnique({ where: { id } });
    if (!article) {
      throw new NotFoundException('Help article not found');
    }

    return this.prisma.helpArticle.delete({ where: { id } });
  }

  /**
   * Admin: Retrieve all inbound user queries
   * Spelling: Queries
   */
  async getAdminQueries(status?: QueryStatus, category?: HelpCategory, search?: string) {
    const whereClause: any = {};

    if (status) {
      whereClause.status = status;
    }

    if (category) {
      whereClause.category = category;
    }

    if (search && search.trim()) {
      const q = search.trim();
      whereClause.OR = [
        { referenceNumber: { contains: q, mode: 'insensitive' } },
        { name: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { subject: { contains: q, mode: 'insensitive' } },
        { message: { contains: q, mode: 'insensitive' } },
      ];
    }

    return this.prisma.helpQuery.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Admin: Retrieve single query details
   */
  async getQueryById(id: string) {
    const query = await this.prisma.helpQuery.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    if (!query) {
      throw new NotFoundException('Help query not found');
    }

    return query;
  }

  /**
   * Admin: Update query status (READ, RESOLVED, UNREAD) and internal notes
   * Zero outbound messaging or email reply bloat.
   */
  async updateQueryStatus(id: string, dto: UpdateQueryStatusDto) {
    const query = await this.prisma.helpQuery.findUnique({ where: { id } });
    if (!query) {
      throw new NotFoundException('Help query not found');
    }

    return this.prisma.helpQuery.update({
      where: { id },
      data: {
        status: dto.status,
        internalNotes: dto.internalNotes !== undefined ? dto.internalNotes : query.internalNotes,
        resolvedAt: dto.status === QueryStatus.RESOLVED ? new Date() : null,
      },
    });
  }

  /**
   * Seed: Populates high-quality, realistic initial guide articles for all 5 categories
   */
  async seedDefaultArticles() {
    const sampleArticles = [
      // 1. HOME_HOST Guides
      {
        title: 'Getting paid as a new host',
        slug: 'getting-paid-as-a-new-host',
        category: HelpCategory.HOME_HOST,
        coverImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Learn how host payouts work, how to connect your bank account, and when your funds will arrive after guest check-in.',
        content: `### How Host Payouts Work on Experience Stays\n\nWhen a guest reserves your stay, Experience Stays securely collects payment. Your payout is automatically released **24 hours after your guest’s scheduled check-in date**.\n\n#### Adding Your Payout Method\n1. Go to your Host Dashboard.\n2. Navigate to **Earnings & Payouts**.\n3. Enter your valid Indian Bank Account details (Account Number & IFSC Code) or verified UPI ID.\n4. Complete PAN verification for TDS compliance as per statutory guidelines.\n\n#### Processing Time\nBank transfers typically take 1 to 3 business days to reflect in your designated bank account, depending on banking clearing cycles.`,
        readingTime: 4,
        displayOrder: 1,
      },
      {
        title: 'Getting protected through StayCover',
        slug: 'getting-protected-through-staycover',
        category: HelpCategory.HOME_HOST,
        coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Comprehensive protection included for every host: property damage protection and liability insurance.',
        content: `### What is StayCover?\n\nStayCover is top-to-bottom protection provided to all Experience Stays hosts at zero additional charge whenever you host a reservation.\n\n#### What is Covered?\n- **Property Damage Protection:** Up to ₹5,00,000 for rare damage caused by guests to your place or belongings.\n- **Deep Cleaning Coverage:** Reimbursement for unexpected deep cleaning fees when guests leave excessive mess.\n- **Pet Damage Protection:** Coverage for unexpected damage caused by authorized or unauthorized assistance animals.\n\n#### How to File a Claim\nSubmit photographic evidence within 14 days of checkout through your Host Dashboard.`,
        readingTime: 3,
        displayOrder: 2,
      },
      {
        title: 'How to create house rules that guests respect',
        slug: 'how-to-create-house-rules-that-guests-respect',
        category: HelpCategory.HOME_HOST,
        coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Set clear expectations around quiet hours, smoking, pets, and visitors to ensure smooth, stress-free stays.',
        content: `### Clear Expectations Mean Happier Guests\n\nHouse rules set clear boundaries before a guest books your property. Guests must review and agree to your rules before completing their reservation.\n\n#### Essential Rule Categories\n- **Check-in & Checkout Times:** Standard check-in (e.g. 2:00 PM) and checkout (e.g. 11:00 AM).\n- **Quiet Hours:** Recommended between 10:00 PM and 7:00 AM.\n- **Smoking & Parties:** Zero tolerance for unauthorized events or indoor smoking.\n- **Guest Count Verification:** No unregistered overnight guests permitted on the premises.`,
        readingTime: 3,
        displayOrder: 3,
      },

      // 2. GUEST Guides
      {
        title: 'Understanding cancellation policies and refunds',
        slug: 'understanding-cancellation-policies-and-refunds',
        category: HelpCategory.GUEST,
        coverImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Everything you need to know about flexible, moderate, and strict cancellation policies before you book.',
        content: `### How Refunds Work on Experience Stays\n\nHosts select a cancellation policy for their property. When you cancel, your refund is automatically computed according to the host’s published terms.\n\n#### Common Cancellation Tiers\n- **Flexible:** Full refund up to 24 hours prior to check-in.\n- **Moderate:** Full refund up to 5 days prior to check-in; 50% refund thereafter.\n- **Firm / Strict:** Full refund up to 14 days prior to check-in.\n\n#### How to Request a Cancellation\nVisit **Trips**, click your active booking, select **Cancel Reservation**, and inspect your exact computed refund before confirming.`,
        readingTime: 4,
        displayOrder: 1,
      },
      {
        title: 'How to check in smoothly and coordinate keys',
        slug: 'how-to-check-in-smoothly-and-coordinate-keys',
        category: HelpCategory.GUEST,
        coverImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Follow these check-in tips to coordinate arrival time, keypad codes, and directions with your host.',
        content: `### Seamless Arrival Guide\n\n48 hours before check-in, your full property address, Google Maps location pin, and check-in instructions unlock in your booking dashboard.\n\n#### Check-in Checklist\n1. Message your host your estimated arrival time.\n2. Review self check-in smart lock codes or lockbox combinations.\n3. Inspect the property upon arrival and report any cleanliness or maintenance issues within 24 hours.`,
        readingTime: 2,
        displayOrder: 2,
      },

      // 3. EXPERIENCE_HOST Guides
      {
        title: 'Hosting memorable local experiences and culinary workshops',
        slug: 'hosting-memorable-local-experiences',
        category: HelpCategory.EXPERIENCE_HOST,
        coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Turn your passion, city walk, or artisan craft into an unforgettable experience for travelers.',
        content: `### Experience Hosting Standards\n\nExperience Stays connects travelers with passionate local experts offering heritage tours, pottery workshops, culinary walks, and outdoor adventures.\n\n#### Essential Requirements\n- **Deep Expertise:** Showcase intimate local knowledge and hands-on guidance.\n- **Safety Protocols:** Provide adequate safety gear, first-aid accessibility, and clear disclosures.\n- **Small Group Focus:** Keep group sizes intimate (typically 4–10 guests) for personalized interaction.`,
        readingTime: 3,
        displayOrder: 1,
      },

      // 4. SERVICE_HOST Guides
      {
        title: 'Partnering as a hospitality service provider',
        slug: 'partnering-as-a-hospitality-service-provider',
        category: HelpCategory.SERVICE_HOST,
        coverImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Provide professional turnover cleaning, airport transfers, and private chef services for premier villa stays.',
        content: `### Empowering Regional Service Providers\n\nService hosts are verified third-party partners providing turnkey services to villas and homestays.\n\n#### Service Categories\n- **Turnover Cleaning:** Hotel-grade linen laundering and villa sanitization.\n- **Private Dining:** On-demand chefs specializing in authentic regional cuisine.\n- **Chauffeur & Mobility:** Airport pickup and intercity sightseeing fleets.`,
        readingTime: 4,
        displayOrder: 1,
      },

      // 5. TRAVEL_ADMIN Guides
      {
        title: 'Managing corporate travel portfolios and group itineraries',
        slug: 'managing-corporate-travel-portfolios',
        category: HelpCategory.TRAVEL_ADMIN,
        coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
        excerpt: 'Tools and workflows for executive assistants and corporate travel managers organizing offsites and team retreats.',
        content: `### Corporate & Group Travel Management\n\nTravel administrators can manage company-wide accommodation bookings, unified invoicing, and dedicated GST tax invoice compliance.\n\n#### Admin Features\n- **Consolidated Monthly Billing:** Download GST-compliant tax invoices with state-specific GSTIN attribution.\n- **Team Travel Tracking:** View live arrival dates and coordinate multi-villa retreats.\n- **Centralized Cancellation Flexibility:** Enjoy dedicated corporate cancellation windows for group bookings.`,
        readingTime: 3,
        displayOrder: 1,
      },
    ];

    for (const item of sampleArticles) {
      await this.prisma.helpArticle.create({
        data: item,
      });
    }
  }
}
