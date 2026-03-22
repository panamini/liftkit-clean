export default function Page() {
  return (
    <div className="lk-flex lk-flex-col lk-gap-24 lk-p-24">
      
      <h1 className="lk-text-xl">LiftKit Demo</h1>

      {/* Buttons */}
      <div className="lk-flex lk-gap-12">
        <button className="lk-button">Primary</button>
        <button className="lk-button lk-outline">Outline</button>
      </div>

      {/* Card */}
      <div className="lk-card lk-p-16">
        <h2 className="lk-text-lg">Card</h2>
        <p className="lk-text">This is a LiftKit card</p>
      </div>

      {/* Inputs */}
      <div className="lk-flex lk-flex-col lk-gap-12">
        <input className="lk-input" placeholder="Your name" />
        <input className="lk-input" placeholder="Email" />
      </div>

      {/* Grid */}
      <div className="lk-grid lk-gap-12">
        <div className="lk-card lk-p-16">Item 1</div>
        <div className="lk-card lk-p-16">Item 2</div>
        <div className="lk-card lk-p-16">Item 3</div>
      </div>

    </div>
  );
}