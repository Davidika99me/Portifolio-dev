import './SectionTitle.css'

export function SectionTitle({ title }) {
  const words = title.split(' ');
  const lastWord = words.pop();
  const firstPart = words.join(' ');

  return (
    <div className="section-header animate-fade">
   
      <div className="circuit-path left">
        <div className="branch branch-top"></div>
        <span className="dot main-dot"></span>
        <div className="line"></div>
        <div className="branch branch-bottom"></div>
      </div>

      <div className="title-wrapper">
        <h2 className="title">
          {firstPart} <span className="accent-text">{lastWord}</span>
        </h2>
      </div>

      <div className="circuit-path right">
        <div className="branch branch-top"></div>
        <div className="line"></div>
        <span className="dot main-dot"></span>
        <div className="branch branch-bottom"></div>
      </div>
    </div>
  )
}