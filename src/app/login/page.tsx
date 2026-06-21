import { ArrowLeft, ArrowRight, LockKeyhole, Mail } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "@/components/brand/logo-mark";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="auth-page">
      <Link className="back-link" href="/"><ArrowLeft aria-hidden="true" size={18} /> Back home</Link>
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-card__brand"><LogoMark size="large" /></div>
        <p className="eyebrow">Welcome back, gardener</p>
        <h1 id="login-title">Let’s see what’s sprouting.</h1>
        <p className="auth-card__intro">Sign in to tend your habits and keep your garden growing.</p>
        {/* Authentication will be connected to a real provider in a later phase. */}
        <form className="auth-form" action="/app/today">
          <label htmlFor="email">Email address</label>
          <div className="input-wrap"><Mail aria-hidden="true" size={19} /><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></div>
          <label htmlFor="password">Password</label>
          <div className="input-wrap"><LockKeyhole aria-hidden="true" size={19} /><input id="password" name="password" type="password" autoComplete="current-password" placeholder="At least 8 characters" minLength={8} required /></div>
          <Button type="submit" fullWidth>Sign in <ArrowRight aria-hidden="true" size={19} /></Button>
        </form>
        <p className="auth-card__note">Prototype note: sign-in is not connected yet. This form opens the visual demo only.</p>
        <p className="auth-card__footer">New here? <Link href="/app/today">Create an account</Link></p>
      </section>
    </main>
  );
}
