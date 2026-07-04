import { useState } from "react";
import Scene from "./components/Scene";
import Overlay from "./components/Overlay";
import InquiryModal from "./components/InquiryModal";
import { paintings, type Painting } from "./data/paintings";

function App() {
  const [focusIndex, setFocusIndex] = useState(-1);
  const [inquiryPainting, setInquiryPainting] = useState<Painting | null>(null);

  return (
    <div className="app">
      <Scene paintings={paintings} onFocusChange={setFocusIndex} />
      <Overlay
        index={focusIndex}
        total={paintings.length}
        paintings={paintings}
        onInquire={setInquiryPainting}
      />
      <InquiryModal painting={inquiryPainting} onClose={() => setInquiryPainting(null)} />
    </div>
  );
}

export default App;
