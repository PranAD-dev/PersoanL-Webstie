import Link from 'next/link';
export default function Home() {
  return (
    <video autoPlay loop muted playsInline>
      <source src="/darksouls.mp4" type="video/mp4"/>
    </video>
  );
}
