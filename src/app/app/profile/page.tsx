import { Bell, ChevronRight, Clock3, LogOut, Moon, Palette, Settings2, Sun, UserRound } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { Card } from "@/components/ui/card";

function SettingRow({ icon: Icon, label, value }: { icon: typeof Bell; label: string; value: string }) {
  return (
    <div className="setting-row">
      <span className="setting-row__icon"><Icon aria-hidden="true" size={20} /></span>
      <div><strong>{label}</strong><span>{value}</span></div>
      <ChevronRight aria-hidden="true" size={20} />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="page-stack">
      <AppHeader title="Profile" subtitle="Your little corner" />
      <Card className="profile-summary">
        <div className="profile-avatar" aria-hidden="true"><UserRound size={32} /></div>
        <div><h2>Aroha</h2><p>Curious Cultivator · Level 7</p><span>Gardening since June 2026</span></div>
        <button className="small-button" type="button" aria-label="Edit profile, not available in prototype" disabled>Edit</button>
      </Card>

      <section aria-labelledby="preferences-title">
        <div className="section-row"><div><p className="eyebrow">Make it yours</p><h2 id="preferences-title">Preferences</h2></div></div>
        <Card className="settings-card">
          {/* Settings are visual placeholders until persistence is connected. */}
          <SettingRow icon={Palette} label="Appearance" value="Use device setting" />
          <SettingRow icon={Bell} label="Notifications" value="Gentle daily reminder" />
          <SettingRow icon={Settings2} label="Week starts on" value="Monday" />
          <SettingRow icon={Clock3} label="Timezone" value="Pacific/Auckland" />
        </Card>
      </section>

      <section aria-labelledby="theme-title">
        <div className="section-row"><div><p className="eyebrow">Preview only</p><h2 id="theme-title">Garden mood</h2></div></div>
        <div className="theme-options" aria-label="Theme controls are not functional in this prototype">
          <button type="button" className="theme-option theme-option--active" disabled><Sun aria-hidden="true" /> Sunlit <span>Selected</span></button>
          <button type="button" className="theme-option" disabled><Moon aria-hidden="true" /> Moonlit <span>Coming soon</span></button>
        </div>
      </section>

      <section aria-labelledby="account-title">
        <div className="section-row"><div><p className="eyebrow">Prototype account</p><h2 id="account-title">Account</h2></div></div>
        <Card className="settings-card"><button type="button" className="account-action" disabled><LogOut aria-hidden="true" size={20} /> Sign out <span>Not connected</span></button></Card>
      </section>
      <p className="prototype-note">Profile controls are previews only. Settings are not saved yet.</p>
    </div>
  );
}
