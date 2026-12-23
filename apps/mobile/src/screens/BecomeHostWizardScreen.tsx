import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { MobileUser } from '../services/auth-api';
import {
  clearMobileWizardDraft,
  fetchMobilePlatformControls,
  MobileCreatedListing,
  saveMobileListing,
  submitMobileHostApplication,
} from '../services/host-api';
import { buildWizardSubmissionPayload, hydrateWizardDraft, saveMobileWizardDraft } from '../components/host-wizard/wizard-draft';
import {
  BookingType,
  isWizardStepValid,
  PlaceType,
  WizardDiscounts,
  WizardSafety,
} from '../components/host-wizard/wizard-constants';
import { WizardFooter } from '../components/host-wizard/WizardHeaderFooter';
import { WizardStepsPhase1 } from '../components/host-wizard/WizardStepsPhase1';
import { WizardStepsPhase2 } from '../components/host-wizard/WizardStepsPhase2';
import { WizardStepsPhase3 } from '../components/host-wizard/WizardStepsPhase3';
import { WizardModals } from '../components/host-wizard/WizardModals';
import { WizardAddressModal } from '../components/host-wizard/WizardAddressModal';
import {
  CelebrationModal,
  SimilarListingsModal,
} from '../components/host-wizard/WizardExtraModals';
import { sharedStyles } from '../theme/tokens';

interface BecomeHostWizardScreenProps {
  user: MobileUser;
  onExit: () => void;
  onComplete: (listing: MobileCreatedListing) => void;
}

export const BecomeHostWizardScreen: React.FC<BecomeHostWizardScreenProps> = ({
  user,
  onExit,
  onComplete,
}) => {
  const [step, setStep] = useState(1);

  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [flatHouse, setFlatHouse] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formattedAddress, setFormattedAddress] = useState('');

  const [category, setCategory] = useState('House');
  const [placeType, setPlaceType] = useState<PlaceType>('ENTIRE_PLACE');
  const [isPreciseLocation, setIsPreciseLocation] = useState(true);

  const [guests, setGuests] = useState(4);
  const [bedrooms, setBedrooms] = useState(2);
  const [beds, setBeds] = useState(2);
  const [bathrooms, setBathrooms] = useState(2);
  const [hasBedroomLock, setHasBedroomLock] = useState(false);

  const [amenities, setAmenities] = useState<string[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [highlights, setHighlights] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState<string[]>([]);

  const [bookingType, setBookingType] = useState<BookingType>('INSTANT');
  const [instantBookEnabled, setInstantBookEnabled] = useState(true);
  const [basePrice, setBasePrice] = useState(2034);
  const [weekendRate, setWeekendRate] = useState(10);
  const [isPriceModalOpen, setIsPriceModalOpen] = useState(false);
  const [tempPriceInput, setTempPriceInput] = useState('2034');
  const [isWeekendModalOpen, setIsWeekendModalOpen] = useState(false);
  const [tempWeekendInput, setTempWeekendInput] = useState('10');
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);

  const [discounts, setDiscounts] = useState<WizardDiscounts>({
    topRated: 0,
    newListing: 0,
    weekly: 0,
    lastMinute: 0,
  });

  const [safety, setSafety] = useState<WizardSafety>({
    exteriorCamera: false,
    noiseDecibel: false,
    weaponsPresent: false,
  });

  const [resParts, setResParts] = useState<string[]>(['', '', '', '', '', '', '']);
  const [isBusinessEntity, setIsBusinessEntity] = useState(false);
  const [applicantName, setApplicantName] = useState(`${user.firstName} ${user.lastName}`.trim());
  const [applicantEmail, setApplicantEmail] = useState(user.email || '');
  const [applicantPhone, setApplicantPhone] = useState(user.phone || '');
  const [alternatePhone, setAlternatePhone] = useState('');
  const [draftLoaded, setDraftLoaded] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [celebrationListing, setCelebrationListing] = useState<MobileCreatedListing | null>(null);
  const [isStepMediaReady, setIsStepMediaReady] = useState(true);

  const userKey = user.id || user.email || user.phone || 'guest';

  useEffect(() => {
    void fetchMobilePlatformControls().then((controls) => {
      setInstantBookEnabled(controls.instantBookEnabled);
      if (!controls.instantBookEnabled) setBookingType((p) => (p === 'INSTANT' ? 'REQUEST' : p));
    });
  }, []);

  useEffect(() => {
    void hydrateWizardDraft(userKey, {
      setStep, setFormattedAddress, setCity, setStateName, setPostalCode,
      setCategory, setPlaceType, setIsPreciseLocation, setGuests, setBedrooms,
      setBeds, setBathrooms, setHasBedroomLock, setAmenities, setPhotos,
      setTitle, setHighlights, setDescription, setSeoKeywords, setBookingType,
      setBasePrice, setWeekendRate, setDiscounts, setSafety, setResParts,
      setIsBusinessEntity, setApplicantName, setApplicantEmail, setApplicantPhone, setAlternatePhone,
    }).finally(() => setDraftLoaded(true));
  }, [userKey]);

  useEffect(() => {
    if (!draftLoaded) return;
    void saveMobileWizardDraft(userKey, {
      step, formattedAddress, city, stateName, postalCode, category, placeType,
      isPreciseLocation, guests, bedrooms, beds, bathrooms, hasBedroomLock,
      amenities, photos, title, highlights, description, seoKeywords,
      bookingType: instantBookEnabled ? bookingType : 'REQUEST', basePrice, weekendRate, discounts, safety, resParts,
      isBusinessEntity, applicantName, applicantEmail, applicantPhone, alternatePhone,
    });
  }, [
    draftLoaded, userKey, step, formattedAddress, city, stateName, postalCode, category,
    placeType, isPreciseLocation, guests, bedrooms, beds, bathrooms, hasBedroomLock,
    amenities, photos, title, highlights, description, seoKeywords, bookingType,
    basePrice, weekendRate, discounts, safety, resParts, isBusinessEntity,
    applicantName, applicantEmail, applicantPhone, alternatePhone,
  ]);

  useEffect(() => {
    if (step === 2 || step === 8 || step === 14) {
      setIsStepMediaReady(false);
      const fallback = setTimeout(() => setIsStepMediaReady(true), 4000);
      return () => clearTimeout(fallback);
    }
    setIsStepMediaReady(true);
  }, [step]);

  const toggleAmenity = (id: string) => {
    setAmenities((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  const toggleHighlight = (h: string) => {
    setHighlights((prev) => {
      if (prev.includes(h)) return prev.filter((x) => x !== h);
      if (prev.length < 2) return [...prev, h];
      return prev;
    });
  };

  const handleConfirmAddress = () => {
    if (!city.trim() || !stateName.trim()) return;
    const parts = [flatHouse.trim(), streetAddress.trim(), city.trim(), stateName.trim(), postalCode.trim(), 'India'].filter(Boolean);
    const full = parts.join(', ');
    setFormattedAddress(full);
    setIsAddressModalOpen(false);
    if (step === 1) {
      setStep(2);
    }
  };

  const isCurrentStepValid = (): boolean =>
    isWizardStepValid({
      step,
      formattedAddress,
      category,
      placeType,
      guests,
      beds,
      amenities,
      photos,
      title,
      highlights,
      description,
      seoKeywords,
      bookingType,
      basePrice,
      resParts,
      applicantName,
      applicantEmail,
      applicantPhone,
      alternatePhone,
    });

  const handlePublish = async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    const payload = buildWizardSubmissionPayload({
      category, placeType, title, description, highlights, seoKeywords,
      formattedAddress, city, stateName, postalCode, isPreciseLocation,
      guests, bedrooms, beds, bathrooms, hasBedroomLock, amenities, photos,
      bookingType: instantBookEnabled ? bookingType : 'REQUEST', basePrice, weekendRate, discounts, safety, resParts,
      isBusinessEntity, applicantName, applicantEmail, applicantPhone, alternatePhone,
    });

    try {
      const res = await submitMobileHostApplication(payload);
      await clearMobileWizardDraft(userKey);
      const createdListing: MobileCreatedListing = {
        id: res?.applicationNumber || `HOST-${Date.now().toString().slice(-6)}`,
        userKey,
        title: title.trim() || `${category} in ${city.trim() || 'Jaipur'}`,
        category,
        placeType,
        city: city.trim() || 'Jaipur',
        state: stateName.trim() || 'Rajasthan',
        basePrice,
        status: 'PENDING_REVIEW',
        createdAt: new Date().toISOString(),
      };
      await saveMobileListing(userKey, createdListing);
      setCelebrationListing(createdListing);
    } catch (err: any) {
      setSubmitError(err?.message || 'Failed to submit listing. Please check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#FFFFFF' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 22, paddingBottom: 36 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {submitError && (
          <View style={sharedStyles.errorBox}>
            <Text style={sharedStyles.errorText}>{submitError}</Text>
          </View>
        )}

        <WizardStepsPhase1
          step={step}
          formattedAddress={formattedAddress}
          city={city}
          onOpenAddressModal={() => setIsAddressModalOpen(true)}
          category={category}
          setCategory={setCategory}
          placeType={placeType}
          setPlaceType={setPlaceType}
          isPreciseLocation={isPreciseLocation}
          setIsPreciseLocation={setIsPreciseLocation}
          guests={guests}
          setGuests={setGuests}
          bedrooms={bedrooms}
          setBedrooms={setBedrooms}
          beds={beds}
          setBeds={setBeds}
          bathrooms={bathrooms}
          setBathrooms={setBathrooms}
          hasBedroomLock={hasBedroomLock}
          setHasBedroomLock={setHasBedroomLock}
          onVideoReady={() => setIsStepMediaReady(true)}
        />

        <WizardStepsPhase2
          step={step}
          category={category}
          amenities={amenities}
          onToggleAmenity={toggleAmenity}
          photos={photos}
          setPhotos={setPhotos}
          title={title}
          setTitle={setTitle}
          highlights={highlights}
          onToggleHighlight={toggleHighlight}
          description={description}
          setDescription={setDescription}
          seoKeywords={seoKeywords}
          setSeoKeywords={setSeoKeywords}
          onVideoReady={() => setIsStepMediaReady(true)}
        />

        <WizardStepsPhase3
          step={step} bookingType={instantBookEnabled ? bookingType : 'REQUEST'} setBookingType={setBookingType} instantBookEnabled={instantBookEnabled}
          basePrice={basePrice} weekendRate={weekendRate}
          onOpenPriceModal={() => { setTempPriceInput(String(basePrice)); setIsPriceModalOpen(true); }}
          onOpenWeekendModal={() => { setTempWeekendInput(String(weekendRate)); setIsWeekendModalOpen(true); }}
          onOpenSimilarModal={() => setIsSimilarModalOpen(true)}
          discounts={discounts} setDiscounts={setDiscounts} safety={safety} setSafety={setSafety}
          resParts={resParts} setResParts={setResParts}
          isBusinessEntity={isBusinessEntity} setIsBusinessEntity={setIsBusinessEntity}
          applicantName={applicantName} setApplicantName={setApplicantName}
          applicantEmail={applicantEmail} setApplicantEmail={setApplicantEmail}
          applicantPhone={applicantPhone} setApplicantPhone={setApplicantPhone}
          alternatePhone={alternatePhone} setAlternatePhone={setAlternatePhone}
          onVideoReady={() => setIsStepMediaReady(true)}
        />
      </ScrollView>

      {step > 1 && (
        <WizardFooter
          step={step}
          isValid={isCurrentStepValid()}
          isSubmitting={isSubmitting}
          onBack={() => (step > 1 ? setStep(step - 1) : onExit())}
          onNext={() => setStep(step + 1)}
          onPublish={handlePublish}
        />
      )}

      <WizardAddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        flatHouse={flatHouse}
        setFlatHouse={setFlatHouse}
        streetAddress={streetAddress}
        setStreetAddress={setStreetAddress}
        city={city}
        setCity={setCity}
        stateName={stateName}
        setStateName={setStateName}
        postalCode={postalCode}
        setPostalCode={setPostalCode}
        onConfirmAddress={handleConfirmAddress}
      />

      <WizardModals
        isPriceModalOpen={isPriceModalOpen}
        setIsPriceModalOpen={setIsPriceModalOpen}
        tempPriceInput={tempPriceInput}
        setTempPriceInput={setTempPriceInput}
        onSaveBasePrice={setBasePrice}
        isWeekendModalOpen={isWeekendModalOpen}
        setIsWeekendModalOpen={setIsWeekendModalOpen}
        tempWeekendInput={tempWeekendInput}
        setTempWeekendInput={setTempWeekendInput}
        basePrice={basePrice}
        onSaveWeekendRate={setWeekendRate}
        onOpenSimilarModal={() => setIsSimilarModalOpen(true)}
      />

      <SimilarListingsModal
        isOpen={isSimilarModalOpen}
        onClose={() => setIsSimilarModalOpen(false)}
        basePrice={basePrice}
        formattedAddress={formattedAddress}
        category={category}
      />

      <CelebrationModal
        isOpen={Boolean(celebrationListing)}
        applicantName={applicantName}
        applicationNumber={celebrationListing?.id || ''}
        propertyTitle={celebrationListing?.title || ''}
        applicantEmail={applicantEmail}
        onContinue={() => {
          if (celebrationListing) {
            const doneListing = celebrationListing;
            setCelebrationListing(null);
            onComplete(doneListing);
          }
        }}
      />

      {!isStepMediaReady && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            backgroundColor: '#FFFFFF',
            zIndex: 999,
            elevation: 999,
          }}
        >
          <ExperienceStaysLoader size="xl" fullScreen />
        </View>
      )}
    </KeyboardAvoidingView>
  );
};
