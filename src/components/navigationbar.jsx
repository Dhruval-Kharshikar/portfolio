import './navigationbar.css'

function NavigationBar({ title, accentColor, backgroundColor, buttonTextColor, onBack }) {
  return (
    <header
      className="navigation-bar"
      style={{
        '--navigation-accent': accentColor,
        '--navigation-background': backgroundColor,
        '--navigation-button-text': buttonTextColor,
      }}
    >
      <span className="navigation-title">{title}</span>
      <button className="navigation-back" type="button" onClick={onBack}>
        back to home
      </button>
    </header>
  )
}

export default NavigationBar
