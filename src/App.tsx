import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { InquiryModal } from './components/InquiryModal';
import { QuickViewDrawer } from './components/QuickViewDrawer';
import { SiteLayout } from './components/SiteLayout';
import { AboutPage } from './pages/AboutPage';
import { ConditionsPage } from './pages/ConditionsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LotDetailPage } from './pages/LotDetailPage';
import { LotsPage } from './pages/LotsPage';
import type { InquiryAction, Lot } from './types';

interface InquiryState {
  lot: Lot;
  action: InquiryAction;
}

export default function App() {
  const [quickViewLot, setQuickViewLot] = useState<Lot | null>(null);
  const [inquiry, setInquiry] = useState<InquiryState | null>(null);
  const [watchedLotIds, setWatchedLotIds] = useState<string[]>([]);
  const location = useLocation();

  useEffect(() => {
    setQuickViewLot(null);
  }, [location.pathname]);

  function openInquiry(lot: Lot, action: InquiryAction) {
    setInquiry({ lot, action });
  }

  function toggleWatch(lotId: string) {
    setWatchedLotIds((current) =>
      current.includes(lotId)
        ? current.filter((item) => item !== lotId)
        : [...current, lotId],
    );
  }

  return (
    <>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route
            path="/"
            element={
              <HomePage
                watchedLotIds={watchedLotIds}
                onInquiry={openInquiry}
                onQuickView={setQuickViewLot}
                onToggleWatch={toggleWatch}
              />
            }
          />
          <Route
            path="/lots"
            element={
              <LotsPage
                watchedLotIds={watchedLotIds}
                onInquiry={openInquiry}
                onQuickView={setQuickViewLot}
                onToggleWatch={toggleWatch}
              />
            }
          />
          <Route
            path="/lots/:slug"
            element={
              <LotDetailPage
                watchedLotIds={watchedLotIds}
                onInquiry={openInquiry}
                onToggleWatch={toggleWatch}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/conditions-of-sale" element={<ConditionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Route>
      </Routes>

      <QuickViewDrawer
        lot={quickViewLot}
        onClose={() => setQuickViewLot(null)}
        onInquiry={openInquiry}
        onToggleWatch={toggleWatch}
        watched={quickViewLot ? watchedLotIds.includes(quickViewLot.id) : false}
      />

      <InquiryModal
        action={inquiry?.action ?? null}
        lot={inquiry?.lot ?? null}
        onClose={() => setInquiry(null)}
      />
    </>
  );
}
