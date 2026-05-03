import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";

export default function Page() {
  return (
    <SiteChrome>
      <section className="checkout">
        <div className="container narrow">
          <span className="eyebrow">Account</span>
          <h1 className="mt-4">Sign in.</h1>
          <div className="checkout__section">
            <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" defaultValue="amara@example.com" /></div>
            <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" defaultValue="password" /></div>
            <Link className="btn btn-red btn-block" href="/account">Continue</Link>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
