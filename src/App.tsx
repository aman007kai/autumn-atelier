import { useState } from "react";
import Scene from "./components/Scene";
import Overlay from "./components/Overlay";
import InquiryModal from "./components/InquiryModal";
import CommissionModal from "./components/CommissionModal";
import { orderedPaintings, type Painting } from "./data/paintings";

function App() {
  const [focusIndex, setFocusIndex] = useState(-1);
  const [inquiryPainting, setInquiryPainting] = useState<Painting | null>(null);
  const [commissionOpen, setCommissionOpen] = useState(false);

  return (
    <div className="app">
      <Scene paintings={orderedPaintings} onFocusChange={setFocusIndex} />
      <Overlay
        index={focusIndex}
        total={orderedPaintings.length}
        paintings={orderedPaintings}
        onInquire={setInquiryPainting}
        onCommission={() => setCommissionOpen(true)}
      />
      <InquiryModal painting={inquiryPainting} onClose={() => setInquiryPainting(null)} />
      <CommissionModal open={commissionOpen} onClose={() => setCommissionOpen(false)} />
    </div>
  );
}

export default App;
