import { useEffect, useMemo, useRef, useState } from 'react';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ContactSection } from './components/ContactSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { Footer } from './components/Footer';
import { GuestJourneySection } from './components/GuestJourneySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PaymentModal } from './components/PaymentModal';
import { PolicyModal } from './components/PolicyModal';
import { ReservationsSection } from './components/ReservationsSection';
import { RoomDetailModal } from './components/RoomDetailModal';
import { RoomsSection } from './components/RoomsSection';
import { SanctuaryAbout } from './components/SanctuaryAbout';
import { SanctuaryMatchQuiz } from './components/SanctuaryMatchQuiz';
import { SeamlessHospitalitySection } from './components/SeamlessHospitalitySection';
import {
  BookingSummaryData,
  ConfirmedBookingReceipt,
  PaymentFormValues,
  PolicyKey,
  Room,
  RoomId,
} from './types/hotel';
import {
  findDefaultAvailableRange,
  formatDisplayDate,
  formatPaymentMethodSummary,
  generateDemoBookingRef,
  getNightKeysInRange,
} from './utils/bookingLogic';
import {
  HEADER_NAV_LINKS,
  NavSectionId,
  resolveSectionIdFromHref,
  scrollToSectionById,
} from './utils/navigation';

const OBSERVED_SECTION_IDS: NavSectionId[] = [
  'home',
  'about',
  'experiences',
  'rooms',
  'amenities',
  'our-story',
  'reservations',
  'sanctuary-match',
  'contact',
];

function isNavSectionId(id: string | null): id is NavSectionId {
  return (
    id !== null &&
    (OBSERVED_SECTION_IDS as readonly string[]).includes(id)
  );
}

const BOOKED_DATES_STORAGE_KEY = 'ckn-booked-dates-v1';

type BookedDatesByRoom = Record<RoomId, string[]>;

const EMPTY_BOOKED_DATES: BookedDatesByRoom = {
  'emerald-retreat': [],
  'canopy-suite': [],
  'grand-sanctuary': [],
};

function sanitizeDateKeys(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is string =>
      typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item)
  );
}

function loadBookedDatesFromStorage(): BookedDatesByRoom {
  try {
    const raw = window.localStorage.getItem(BOOKED_DATES_STORAGE_KEY);
    if (!raw) return EMPTY_BOOKED_DATES;
    const parsed = JSON.parse(raw) as Partial<Record<RoomId, unknown>>;
    return {
      'emerald-retreat': sanitizeDateKeys(parsed['emerald-retreat']),
      'canopy-suite': sanitizeDateKeys(parsed['canopy-suite']),
      'grand-sanctuary': sanitizeDateKeys(parsed['grand-sanctuary']),
    };
  } catch {
    return EMPTY_BOOKED_DATES;
  }
}

export default function App() {
  const todayDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('ckn-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState<NavSectionId>(() => {
    const initialId = resolveSectionIdFromHref(window.location.hash);
    return isNavSectionId(initialId) ? initialId : 'home';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('ckn-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  const navLockUntilRef = useRef<number>(0);

  const navigateToSection = (sectionId: NavSectionId) => {
    navLockUntilRef.current = Date.now() + 1100;
    setActiveSection(sectionId);
    scrollToSectionById(sectionId);
  };

  useEffect(() => {
    const initialId = resolveSectionIdFromHref(window.location.hash);
    if (isNavSectionId(initialId) && initialId !== 'home') {
      navLockUntilRef.current = Date.now() + 400;
      scrollToSectionById(initialId, { behavior: 'auto', updateHash: false });
    }

    const handleHashChange = () => {
      const nextId = resolveSectionIdFromHref(window.location.hash);
      if (isNavSectionId(nextId)) {
        navLockUntilRef.current = Date.now() + 1100;
        setActiveSection(nextId);
        scrollToSectionById(nextId, { updateHash: false });
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    const headerIds = new Set<string>(HEADER_NAV_LINKS.map((l) => l.id));
    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && elements.length > 0) {
      observer = new IntersectionObserver(
        (entries) => {
          if (Date.now() < navLockUntilRef.current) return;
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (a, b) =>
                Math.abs(a.boundingClientRect.top) -
                Math.abs(b.boundingClientRect.top)
            );
          if (visible.length > 0) {
            const id = visible[0].target.id;
            if (headerIds.has(id) && isNavSectionId(id)) {
              setActiveSection(id);
            }
          }
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 }
      );
      elements.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      observer?.disconnect();
    };
  }, []);

  const [bookedDatesByRoom, setBookedDatesByRoom] = useState<BookedDatesByRoom>(
    loadBookedDatesFromStorage
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        BOOKED_DATES_STORAGE_KEY,
        JSON.stringify(bookedDatesByRoom)
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [bookedDatesByRoom]);

  const initialDates = useMemo(
    () =>
      findDefaultAvailableRange(
        todayDate,
        'emerald-retreat',
        2,
        bookedDatesByRoom['emerald-retreat']
      ),
    // Only seed initial selection once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [todayDate]
  );

  const [selectedRoomId, setSelectedRoomId] =
    useState<RoomId>('emerald-retreat');
  const [checkInKey, setCheckInKey] = useState<string>(initialDates.checkInKey);
  const [checkOutKey, setCheckOutKey] = useState<string>(
    initialDates.checkOutKey
  );
  const [adults, setAdults] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [roomsCount, setRoomsCount] = useState<number>(1);

  const [detailRoom, setDetailRoom] = useState<Room | null>(null);
  const [pendingPaymentSummary, setPendingPaymentSummary] =
    useState<BookingSummaryData | null>(null);
  const [confirmedCalendarNotice, setConfirmedCalendarNotice] = useState<
    string | null
  >(null);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const scrollToReservations = () => {
    navigateToSection('reservations');
  };

  const handleBookRoom = (room: Room) => {
    setSelectedRoomId(room.id);
    setConfirmedCalendarNotice(null);
    const nextDates = findDefaultAvailableRange(
      todayDate,
      room.id,
      2,
      bookedDatesByRoom[room.id]
    );
    setCheckInKey(nextDates.checkInKey);
    setCheckOutKey(nextDates.checkOutKey);
    scrollToReservations();
  };

  const handleSelectRoomFromReservations = (roomId: RoomId) => {
    setSelectedRoomId(roomId);
    setConfirmedCalendarNotice(null);
    const nextDates = findDefaultAvailableRange(
      todayDate,
      roomId,
      2,
      bookedDatesByRoom[roomId]
    );
    setCheckInKey(nextDates.checkInKey);
    setCheckOutKey(nextDates.checkOutKey);
  };

  const handleConfirmPayment = (
    summary: BookingSummaryData,
    values: PaymentFormValues
  ): ConfirmedBookingReceipt => {
    const newNightKeys = getNightKeysInRange(
      summary.checkInKey,
      summary.checkOutKey
    );
    const reference = generateDemoBookingRef(summary.room.id, summary.checkInKey);

    setBookedDatesByRoom((prev) => {
      const merged = new Set([...prev[summary.room.id], ...newNightKeys]);
      return {
        ...prev,
        [summary.room.id]: Array.from(merged),
      };
    });

    // Clear selected range so booked nights render immediately as unavailable
    setCheckInKey('');
    setCheckOutKey('');
    setConfirmedCalendarNotice(
      `Reservation ${reference} confirmed. ${formatDisplayDate(
        summary.checkInKey
      )} – ${formatDisplayDate(
        summary.checkOutKey
      )} nights are now marked unavailable for ${summary.room.name}.`
    );

    return {
      reference,
      summary,
      guestName: values.guestName.trim(),
      email: values.email.trim(),
      method: values.method,
      methodSummary: formatPaymentMethodSummary(values),
      confirmedAtIso: new Date().toISOString(),
    };
  };

  const handleClearBookedDatesForRoom = () => {
    setBookedDatesByRoom((prev) => ({
      ...prev,
      [selectedRoomId]: [],
    }));
    setConfirmedCalendarNotice(null);
    const nextDates = findDefaultAvailableRange(todayDate, selectedRoomId, 2);
    setCheckInKey(nextDates.checkInKey);
    setCheckOutKey(nextDates.checkOutKey);
  };

  return (
    <div className="min-h-screen bg-[#FEF9F0] text-[#1B1C18] transition-colors duration-200 dark:bg-[#111814] dark:text-[#FEF9F0]">
      <Navbar
        isDark={isDark}
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onBookNow={scrollToReservations}
      />

      <main>
        <HeroSection
          onBookNow={scrollToReservations}
          onDiscover={() => navigateToSection('about')}
        />
        <SanctuaryAbout />
        <ExperiencesSection />
        <RoomsSection
          onViewRoom={(room) => setDetailRoom(room)}
          onBookRoom={handleBookRoom}
        />
        <ReservationsSection
          selectedRoomId={selectedRoomId}
          onSelectRoomId={handleSelectRoomFromReservations}
          checkInKey={checkInKey}
          checkOutKey={checkOutKey}
          onChangeDates={(inKey, outKey) => {
            setConfirmedCalendarNotice(null);
            setCheckInKey(inKey);
            setCheckOutKey(outKey);
          }}
          adults={adults}
          onChangeAdults={setAdults}
          childrenCount={childrenCount}
          onChangeChildrenCount={setChildrenCount}
          roomsCount={roomsCount}
          onChangeRoomsCount={setRoomsCount}
          todayDate={todayDate}
          bookedDateKeys={bookedDatesByRoom[selectedRoomId]}
          confirmedNotice={confirmedCalendarNotice}
          onClearBookedDates={handleClearBookedDatesForRoom}
          onContinueToBooking={(summary) => setPendingPaymentSummary(summary)}
        />
        <AmenitiesSection
          onInquireAmenity={() => navigateToSection('contact')}
        />
        <GuestJourneySection />
        <SeamlessHospitalitySection />
        <SanctuaryMatchQuiz
          onBookRecommendedRoom={handleBookRoom}
          onViewRoomDetails={(room) => setDetailRoom(room)}
        />
        <ContactSection />
      </main>

      <Footer
        onOpenPolicy={(key) => setActivePolicy(key)}
        onNavigate={navigateToSection}
      />

      <RoomDetailModal
        room={detailRoom}
        onClose={() => setDetailRoom(null)}
        onBookRoom={handleBookRoom}
      />

      <PaymentModal
        summary={pendingPaymentSummary}
        onClose={() => setPendingPaymentSummary(null)}
        onConfirmPayment={handleConfirmPayment}
      />

      <PolicyModal
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
