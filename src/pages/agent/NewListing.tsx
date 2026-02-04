import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AgentSidebar } from '../../components/layout/AgentSidebar';
import { mockOwners } from '../../data/mockAgentOwner';
import { 
  ArrowLeft, 
  Building2, 
  MapPin, 
  DollarSign,
  Upload,
  CheckCircle,
  X,
  Image as ImageIcon
} from 'lucide-react';

interface FormData {
  title: string;
  description: string;
  type: string;
  location: string;
  priceAmount: string;
  priceUnit: 'hour' | 'day' | 'week' | 'month';
  ownerId: string;
}

interface FormErrors {
  title?: string;
  description?: string;
  type?: string;
  location?: string;
  priceAmount?: string;
  ownerId?: string;
}

export function NewListing() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    type: '',
    location: '',
    priceAmount: '',
    priceUnit: 'month',
    ownerId: '',
  });

  const approvedOwners = mockOwners.filter(o => o.status === 'approved');

  const validateField = (name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case 'title':
        if (!value.trim()) return 'Title is required';
        if (value.length < 5) return 'Title must be at least 5 characters';
        break;
      case 'description':
        if (!value.trim()) return 'Description is required';
        if (value.length < 20) return 'Description must be at least 20 characters';
        break;
      case 'type':
        if (!value) return 'Property type is required';
        break;
      case 'location':
        if (!value.trim()) return 'Location is required';
        break;
      case 'priceAmount':
        if (!value) return 'Price is required';
        if (parseFloat(value) <= 0) return 'Price must be greater than 0';
        break;
      case 'ownerId':
        if (!value) return 'Please select an owner';
        break;
    }
    return undefined;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setTouched(prev => ({ ...prev, [field]: true }));
    
    const error = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    const fieldsToValidate: Array<keyof FormErrors> = ['title', 'description', 'type', 'location', 'priceAmount', 'ownerId'];
    
    fieldsToValidate.forEach(key => {
      const error = validateField(key as keyof FormData, formData[key as keyof FormData]);
      if (error) {
        (newErrors as any)[key] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched({
      title: true,
      description: true,
      type: true,
      location: true,
      priceAmount: true,
      ownerId: true,
    });

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent, asDraft: boolean = false) => {
    e.preventDefault();
    
    if (!asDraft && !validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    
    if (asDraft) {
      alert('Listing saved as draft!');
    } else {
      alert('Listing created and submitted for approval!');
    }
    
    navigate('/app/agent/listings');
  };

  const handleImageUpload = () => {
    // Mock image upload
    const mockImages = [
      'https://images.unsplash.com/photo-1497366216548-495b6b4f3182?w=400',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400',
    ];
    const randomImage = mockImages[Math.floor(Math.random() * mockImages.length)];
    setImages(prev => [...prev, randomImage]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const propertyTypes = [
    { value: 'COWORKING', label: 'Coworking Space' },
    { value: 'WAREHOUSE', label: 'Warehouse' },
    { value: 'SHOP', label: 'Retail/Shop' },
    { value: 'EVENT_VENUE', label: 'Event Venue' },
    { value: 'STUDIO', label: 'Studio' },
    { value: 'LAND', label: 'Land' },
    { value: 'PARKING', label: 'Parking' },
  ];

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <AgentSidebar className="hidden lg:flex" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/app/agent/listings')}
                className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-[var(--text-secondary)]" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-[var(--text-primary)]">Create New Listing</h1>
                <p className="text-sm text-[var(--text-secondary)]">
                  Add a new property listing for one of your owners
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Form */}
        <main className="flex-1 overflow-y-auto p-6">
          <form className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Basic Info */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-accent-600" />
                    Basic Information
                  </h2>
                  <div className="space-y-4">
                    <Input
                      label="Listing Title"
                      placeholder="e.g., Modern Office Space Downtown"
                      value={formData.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      onBlur={() => handleBlur('title')}
                      error={touched.title ? errors.title : undefined}
                      required
                    />
                    
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Property Type <span className="text-error-500">*</span>
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => handleChange('type', e.target.value)}
                        onBlur={() => handleBlur('type')}
                        className={`w-full px-4 py-2.5 rounded-lg border bg-[var(--bg-secondary)] text-sm transition-colors ${
                          touched.type && errors.type 
                            ? 'border-error-500 focus:border-error-500' 
                            : 'border-[var(--border-primary)] focus:border-accent-500'
                        }`}
                      >
                        <option value="">Select property type...</option>
                        {propertyTypes.map(type => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </select>
                      {touched.type && errors.type && (
                        <p className="mt-1.5 text-xs text-error-600">{errors.type}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Description <span className="text-error-500">*</span>
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        onBlur={() => handleBlur('description')}
                        placeholder="Describe the property, its features, amenities, and ideal use cases..."
                        rows={4}
                        className={`w-full px-4 py-3 rounded-lg border bg-[var(--bg-secondary)] text-sm resize-none transition-colors ${
                          touched.description && errors.description 
                            ? 'border-error-500 focus:border-error-500' 
                            : 'border-[var(--border-primary)] focus:border-accent-500'
                        }`}
                      />
                      {touched.description && errors.description && (
                        <p className="mt-1.5 text-xs text-error-600">{errors.description}</p>
                      )}
                      <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                        {formData.description.length}/500 characters
                      </p>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-accent-600" />
                    Location
                  </h2>
                  <Input
                    label="Address"
                    placeholder="e.g., 123 Main St, San Francisco, CA"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    onBlur={() => handleBlur('location')}
                    error={touched.location ? errors.location : undefined}
                    required
                  />
                </div>

                {/* Pricing */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-accent-600" />
                    Pricing
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Price"
                      type="number"
                      placeholder="0.00"
                      value={formData.priceAmount}
                      onChange={(e) => handleChange('priceAmount', e.target.value)}
                      onBlur={() => handleBlur('priceAmount')}
                      error={touched.priceAmount ? errors.priceAmount : undefined}
                      leftIcon={<span className="text-[var(--text-tertiary)]">$</span>}
                      required
                    />
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Per
                      </label>
                      <select
                        value={formData.priceUnit}
                        onChange={(e) => handleChange('priceUnit', e.target.value as any)}
                        className="w-full px-4 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm"
                      >
                        <option value="hour">Hour</option>
                        <option value="day">Day</option>
                        <option value="week">Week</option>
                        <option value="month">Month</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Images */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-accent-600" />
                    Photos
                  </h2>
                  <div className="grid grid-cols-4 gap-4 mb-4">
                    {images.map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-lg overflow-hidden group">
                        <img src={img} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute top-2 right-2 w-6 h-6 bg-error-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleImageUpload}
                      className="aspect-square rounded-lg border-2 border-dashed border-[var(--border-primary)] hover:border-accent-500 flex flex-col items-center justify-center gap-2 transition-colors"
                    >
                      <Upload className="w-6 h-6 text-[var(--text-tertiary)]" />
                      <span className="text-xs text-[var(--text-tertiary)]">Add Photo</span>
                    </button>
                  </div>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    Add up to 10 photos. First photo will be the cover image.
                  </p>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Owner Selection */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5">
                  <h2 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4">
                    Owner
                  </h2>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                      Select Owner <span className="text-error-500">*</span>
                    </label>
                    <select
                      value={formData.ownerId}
                      onChange={(e) => handleChange('ownerId', e.target.value)}
                      onBlur={() => handleBlur('ownerId')}
                      className={`w-full px-4 py-2.5 rounded-lg border bg-[var(--bg-secondary)] text-sm transition-colors ${
                        touched.ownerId && errors.ownerId 
                          ? 'border-error-500 focus:border-error-500' 
                          : 'border-[var(--border-primary)] focus:border-accent-500'
                      }`}
                    >
                      <option value="">Select an owner...</option>
                      {approvedOwners.map(owner => (
                        <option key={owner.id} value={owner.id}>{owner.name}</option>
                      ))}
                    </select>
                    {touched.ownerId && errors.ownerId && (
                      <p className="mt-1.5 text-xs text-error-600">{errors.ownerId}</p>
                    )}
                  </div>
                  {approvedOwners.length === 0 && (
                    <div className="mt-3 p-3 bg-warning-50 dark:bg-warning-900/20 rounded-lg">
                      <p className="text-xs text-warning-700 dark:text-warning-400">
                        You need to connect with an owner before creating listings.
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('/app/agent/owners')}
                        className="mt-2 text-xs text-accent-600 hover:underline"
                      >
                        Invite an owner →
                      </button>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-5 sticky top-6">
                  <h2 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4">
                    Actions
                  </h2>
                  <div className="space-y-3">
                    <Button 
                      type="submit" 
                      fullWidth 
                      loading={isSubmitting}
                      onClick={(e) => handleSubmit(e, false)}
                      disabled={approvedOwners.length === 0}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Create & Submit
                    </Button>
                    <Button 
                      type="button"
                      variant="secondary" 
                      fullWidth 
                      loading={isSubmitting}
                      onClick={(e) => handleSubmit(e, true)}
                      disabled={approvedOwners.length === 0}
                    >
                      Save as Draft
                    </Button>
                    <Button 
                      type="button"
                      variant="ghost" 
                      fullWidth 
                      onClick={() => navigate('/app/agent/listings')}
                    >
                      Cancel
                    </Button>
                  </div>
                  <p className="mt-4 text-xs text-[var(--text-tertiary)] text-center">
                    Submitting will send this listing to the owner for approval.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
