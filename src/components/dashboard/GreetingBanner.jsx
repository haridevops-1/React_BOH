import '../../styles/components/WelcomeBanner.css';

function GreetingBanner({ title, subtitle, steps }) {
  return (
    <div className="onboarding-banner">
      <div className="banner-header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className="steps-row">
        {steps && steps.map((step, index) => (
          <div key={index} className="step-box">
            <span className="step-circle">{index + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GreetingBanner;
