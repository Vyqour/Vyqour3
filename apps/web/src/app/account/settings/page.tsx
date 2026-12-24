'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { apiClient } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';

export default function SettingsPage() {
  const router = useRouter();
  const { user, hydrated, setUser, logout, fetchMe } = useAuthStore();
  const [profile, setProfile] = useState({ firstName: '', lastName: '', phone: '' });
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (hydrated && !user) router.push('/login');
    if (user) {
      setProfile({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
      });
    }
  }, [user, hydrated, router]);

  if (!hydrated || !user) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  const downloadMyData = async () => {
    setExporting(true);
    try {
      const data = await apiClient.get<unknown>('/users/me/export', { auth: true });
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'vyqour-my-data.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success('Your data has been downloaded');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not download your data');
    } finally {
      setExporting(false);
    }
  };

  const deleteAccount = async () => {
    const typed = window.prompt(
      'This cannot be undone. Type DELETE to permanently delete your account.',
    );
    if (typed?.trim() !== 'DELETE') return;
    try {
      await apiClient.delete('/users/me', { auth: true });
      await logout();
      toast.success('Your account has been deleted');
      router.push('/');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not delete your account');
    }
  };

  return (
    <div className="container-px py-10 md:py-14">
      <Link href="/account" className="text-sm text-muted-foreground hover:text-white">
        ← Account
      </Link>
      <h1 className="mt-4 text-3xl font-medium">Settings</h1>

      <div className="mt-8 grid max-w-xl gap-8">
        <div className="glass rounded-2xl p-6">
          <h2 className="font-medium">Profile</h2>
          <div className="mt-4 space-y-3">
            <div>
              <label className="label-field">First name</label>
              <Input
                value={profile.firstName}
                onChange={(e) => setProfile((p) => ({ ...p, firstName: e.target.value }))}
              />
            </div>
            <div>
              <label className="label-field">Last name</label>
              <Input
                value={profile.lastName}
                onChange={(e) => setProfile((p) => ({ ...p, lastName: e.target.value }))}
              />
            </div>
            <div>
              <label className="label-field">Phone</label>
              <Input
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
              />
            </div>
            <Button
              onClick={async () => {
                try {
                  const u = await apiClient.patch('/users/me', profile, { auth: true });
                  setUser(u as typeof user);
                  await fetchMe();
                  toast.success('Profile updated');
                } catch (e) {
                  toast.error(e instanceof Error ? e.message : 'Failed');
                }
              }}
            >
              Save profile
            </Button>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="font-medium">Change password</h2>
          <div className="mt-4 space-y-3">
            <div>
              <label className="label-field">Current</label>
              <Input
                type="password"
                value={pw.currentPassword}
                onChange={(e) => setPw((p) => ({ ...p, currentPassword: e.target.value }))}
              />
            </div>
            <div>
              <label className="label-field">New</label>
              <Input
                type="password"
                value={pw.newPassword}
                onChange={(e) => setPw((p) => ({ ...p, newPassword: e.target.value }))}
              />
            </div>
            <Button
              variant="secondary"
              onClick={async () => {
                try {
                  await apiClient.post('/auth/change-password', pw, { auth: true });
                  toast.success('Password changed — please sign in again');
                  await logout();
                  router.push('/login');
                } catch (e) {
                  toast.error(e instanceof Error ? e.message : 'Failed');
                }
              }}
            >
              Update password
            </Button>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="font-medium">Your data</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Download a copy of the personal data we hold about you: your profile, addresses,
            orders, wishlist, reviews and support messages. Questions about your data? See our{' '}
            <Link href="/privacy" className="text-primary-glow underline underline-offset-4">
              Privacy Policy
            </Link>{' '}
            or the{' '}
            <Link href="/grievance-redressal" className="text-primary-glow underline underline-offset-4">
              Grievance Redressal
            </Link>{' '}
            page.
          </p>
          <Button variant="secondary" className="mt-4" onClick={downloadMyData} disabled={exporting}>
            {exporting ? 'Preparing...' : 'Download my data'}
          </Button>
        </div>

        <div className="glass rounded-2xl border border-red-500/20 p-6">
          <h2 className="font-medium text-red-400">Delete account</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            This permanently deletes your profile, phone number, wishlist, cart and notifications,
            and signs you out everywhere. Records of past orders, including the delivery address
            used, are kept only for as long as tax and accounting law requires, and are not used
            for anything else.
          </p>
          <Button variant="destructive" className="mt-4" onClick={deleteAccount}>
            Delete account
          </Button>
        </div>
      </div>
    </div>
  );
}
