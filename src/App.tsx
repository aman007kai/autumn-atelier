import { useState } from "react";
import Scene from "./components/Scene";
import Overlay from "./components/Overlay";
import InquiryModal from "./components/InquiryModal";
import { orderedPaintings, type Painting } from "./data/paintings";

function App() {
  const [focusIndex, setFocusIndex] = useState(-1);
  const [inquiryPainting, setInquiryPainting] = useState<Painting | null>(null);

  return (
    <div className="app">
      <Scene paintings={orderedPaintings} onFocusChange={setFocusIndex} />
      <Overlay
        index={focusIndex}
        total={orderedPaintings.length}
        paintings={orderedPaintings}
        onInquire={setInquiryPainting}
      />
      <InquiryModal painting={inquiryPainting} onClose={() => setInquiryPainting(null)} />
    </div>
  );
}

export default App;
