import { useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Tabs, TabList, Tab, TabPanel } from '../components/ui/Tabs';
import { mockUser } from '../data/mockAssets';
import { User, Mail, Phone, Shield, CheckCircle, Moon, Sun, Monitor } from 'lucide-react';

export function Profile() {
  const [user] = useState(mockUser);
  const [theme, setTheme] = useState(user.preferences.theme);

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    // In a real app, this would update the document class
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (newTheme === 'light') {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <Sidebar className="hidden lg:flex" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-6 lg:p-8">
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Profile & Settings</h1>

          <Tabs defaultTab="profile">
            <TabList className="mb-6">
              <Tab id="profile">Profile</Tab>
              <Tab id="account">Account</Tab>
              <Tab id="preferences">Preferences</Tab>
            </TabList>

            <TabPanel id="profile">
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-20 h-20 rounded-full bg-accent-100 flex items-center justify-center text-2xl font-bold text-accent-700">
                    {user.name[0]}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">{user.name}</h2>
                    <p className="text-[var(--text-secondary)]">{user.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {user.verified && (
                        <Badge variant="success" size="sm">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Button variant="secondary" className="ml-auto">
                    Change Photo
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={user.name}
                    leftIcon={<User className="w-4 h-4" />}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={user.email}
                    leftIcon={<Mail className="w-4 h-4" />}
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={user.phone || ''}
                    leftIcon={<Phone className="w-4 h-4" />}
                  />
                </div>

                <div className="mt-6 pt-6 border-t border-[var(--border-primary)]">
                  <Button>Save Changes</Button>
                </div>
              </div>
            </TabPanel>

            <TabPanel id="account">
              <div className="space-y-6">
                {/* Verification Status */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Verification Status
                  </h3>
                  <div className="space-y-3">
                    <VerificationItem 
                      label="Email" 
                      verified={user.verificationStatus.email} 
                    />
                    <VerificationItem 
                      label="Phone" 
                      verified={user.verificationStatus.phone} 
                    />
                    <VerificationItem 
                      label="Identity" 
                      verified={user.verificationStatus.identity} 
                    />
                  </div>
                </div>

                {/* Change Password */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h3 className="font-semibold text-[var(--text-primary)] mb-4">
                    Change Password
                  </h3>
                  <div className="space-y-4 max-w-md">
                    <Input type="password" label="Current Password" />
                    <Input type="password" label="New Password" />
                    <Input type="password" label="Confirm New Password" />
                    <Button>Update Password</Button>
                  </div>
                </div>

                {/* Delete Account */}
                <div className="bg-error-50 dark:bg-error-900/20 rounded-xl border border-error-200 dark:border-error-800 p-6">
                  <h3 className="font-semibold text-error-700 dark:text-error-400 mb-2">
                    Delete Account
                  </h3>
                  <p className="text-sm text-error-600 dark:text-error-300 mb-4">
                    This action cannot be undone. All your data will be permanently deleted.
                  </p>
                  <Button variant="danger">
                    Delete Account
                  </Button>
                </div>
              </div>
            </TabPanel>

            <TabPanel id="preferences">
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h3 className="font-semibold text-[var(--text-primary)] mb-6">
                  Appearance
                </h3>
                
                <div className="space-y-4">
                  <p className="text-sm text-[var(--text-secondary)]">
                    Choose your preferred theme
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    <ThemeOption
                      icon={Sun}
                      label="Light"
                      selected={theme === 'light'}
                      onClick={() => handleThemeChange('light')}
                    />
                    <ThemeOption
                      icon={Moon}
                      label="Dark"
                      selected={theme === 'dark'}
                      onClick={() => handleThemeChange('dark')}
                    />
                    <ThemeOption
                      icon={Monitor}
                      label="System"
                      selected={theme === 'system'}
                      onClick={() => handleThemeChange('system')}
                    />
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--border-primary)]">
                  <h3 className="font-semibold text-[var(--text-primary)] mb-4">
                    Language & Region
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Language
                      </label>
                      <select className="w-full bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg px-3 py-2.5 text-sm">
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Currency
                      </label>
                      <select className="w-full bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg px-3 py-2.5 text-sm">
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </TabPanel>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function VerificationItem({ label, verified }: { label: string; verified: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[var(--text-secondary)]">{label}</span>
      {verified ? (
        <Badge variant="success" size="sm">
          <CheckCircle className="w-3 h-3 mr-1" />
          Verified
        </Badge>
      ) : (
        <Button variant="secondary" size="sm">Verify</Button>
      )}
    </div>
  );
}

function ThemeOption({ 
  icon: Icon, 
  label, 
  selected, 
  onClick 
}: { 
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl border-2 transition-all ${
        selected
          ? 'border-accent-600 bg-accent-50 dark:bg-accent-900/20'
          : 'border-[var(--border-primary)] hover:border-accent-300'
      }`}
    >
      <Icon className={`w-6 h-6 mx-auto mb-2 ${selected ? 'text-accent-600' : 'text-[var(--text-secondary)]'}`} />
      <span className={`text-sm ${selected ? 'text-accent-700 font-medium' : 'text-[var(--text-secondary)]'}`}>
        {label}
      </span>
    </button>
  );
}
