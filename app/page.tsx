import Link from 'next/link';
import './page.css'
export default function Home() {
  return (
    <div className="container">
      <video autoPlay loop muted playsInline>
        <source src="/darksouls.mp4" type="video/mp4"/>
      </video>
      <h1> Pranjal </h1>
    </div>
  );
}
