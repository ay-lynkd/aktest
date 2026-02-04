import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { OwnerSidebar } from '../../components/layout/OwnerSidebar';
import { MobileSidebar } from '../../components/layout/MobileSidebar';
import { useToast } from '../../components/ui/Toast';
import { 
  ArrowLeft, 
  Building2, 
  MapPin, 
  DollarSign, 
  Image as ImageIcon,
  Upload,
  CheckCircle,
  Menu,
  X
} from 'lucide-react';

const PROPERTY_TYPES = [
  { value: 'house', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'office', label: 'Office Space' },
  { value: 'warehouse', label: 'Warehouse' },
  { value: 'shop', label: 'Retail Shop' },
  { value: 'venue', label: 'Event Venue' },
  { value: 'land', label: 'Land/Plot' },
];

export function OwnerNewListing() {
  const navigate = useNavigate();
  const { success } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    propertyType: '',
    location: '',
    price: '',
    priceUnit: 'month',
    bedrooms: '',
    bathrooms: '',
    area: '',
    areaUnit: 'sqft',
    amenities: [] as string[],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.propertyType) newErrors.propertyType = 'Property type is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.price) newErrors.price = 'Price is required';
    if (images.length === 0) newErrors.images = 'At least one image is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    success('Listing Created', 'Your property has been submitted for approval');
    navigate('/app/owner/listings');
  };

  const handleImageUpload = () => {
    // Simulate image upload with placeholder
    const newImage = `https://picsum.photos/400/300?random=${Date.now()}`;
    setImages([...images, newImage]);
    if (errors.images) {
      setErrors({ ...errors, images: '' });
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const toggleAmenity = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const AMENITIES = [
    'WiFi', 'Parking', 'Air Conditioning', 'Heating', 
    'Furnished', 'Security', 'Elevator', 'Garden'
  ];

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <OwnerSidebar className="hidden lg:flex" />
      <MobileSidebar 
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        role="owner"
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[var(--bg-primary)] border-b border-[var(--border-primary)] px-6 py-4">
          <div className="flex items-center gap-4 lg:hidden mb-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-semibold text-[var(--text-primary)]">New Listing</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/app/owner/listings">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Listings
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">Add New Property</h1>
                <p className="text-sm text-[var(--text-secondary)]">
                  Fill in the details to list your property
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Information */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-accent-600" />
                  Basic Information
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Property Title *
                    </label>
                    <Input
                      placeholder="e.g., Modern Office Space Downtown"
                      value={formData.title}
                      onChange={(e) => {
                        setFormData({ ...formData, title: e.target.value });
                        if (errors.title) setErrors({ ...errors, title: '' });
                      }}
                      error={errors.title}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Property Type *
                    </label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => {
                        setFormData({ ...formData, propertyType: e.target.value });
                        if (errors.propertyType) setErrors({ ...errors, propertyType: '' });
                      }}
                      className={`w-full px-4 py-2.5 rounded-lg border bg-[var(--bg-secondary)] text-sm ${
                        errors.propertyType ? 'border-error-500' : 'border-[var(--border-primary)]'
                      }`}
                    >
                      <option value="">Select property type</option>
                      {PROPERTY_TYPES.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                    {errors.propertyType && (
                      <p className="text-xs text-error-500 mt-1">{errors.propertyType}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Description
                    </label>
                    <textarea
                      placeholder="Describe your property, its features, and what makes it unique..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent-600" />
                  Location
                </h2>
                
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                    Address *
                  </label>
                  <Input
                    placeholder="e.g., 123 Main St, New York, NY 10001"
                    value={formData.location}
                    onChange={(e) => {
                      setFormData({ ...formData, location: e.target.value });
                      if (errors.location) setErrors({ ...errors, location: '' });
                    }}
                    error={errors.location}
                  />
                </div>
              </div>

              {/* Pricing */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-accent-600" />
                  Pricing
                </h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Price *
                    </label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      leftIcon={<span className="text-[var(--text-tertiary)]">$</span>}
                      value={formData.price}
                      onChange={(e) => {
                        setFormData({ ...formData, price: e.target.value });
                        if (errors.price) setErrors({ ...errors, price: '' });
                      }}
                      error={errors.price}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Per
                    </label>
                    <select
                      value={formData.priceUnit}
                      onChange={(e) => setFormData({ ...formData, priceUnit: e.target.value })}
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

              {/* Property Details */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                  Property Details
                </h2>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Bedrooms
                    </label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Bathrooms
                    </label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Area
                    </label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder="0"
                        value={formData.area}
                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      />
                      <select
                        value={formData.areaUnit}
                        onChange={(e) => setFormData({ ...formData, areaUnit: e.target.value })}
                        className="px-3 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] text-sm w-24"
                      >
                        <option value="sqft">sqft</option>
                        <option value="m2">m²</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                  Amenities
                </h2>
                
                <div className="flex flex-wrap gap-2">
                  {AMENITIES.map(amenity => (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => toggleAmenity(amenity)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        formData.amenities.includes(amenity)
                          ? 'bg-accent-100 text-accent-700 border border-accent-300'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-primary)] hover:border-accent-300'
                      }`}
                    >
                      {formData.amenities.includes(amenity) && (
                        <CheckCircle className="w-3.5 h-3.5 inline mr-1.5" />
                      )}
                      {amenity}
                    </button>
                  ))}
                </div>
              </div>

              {/* Images */}
              <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-accent-600" />
                  Photos *
                </h2>
                
                <div className="grid grid-cols-4 gap-4">
                  {images.map((img, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-[var(--bg-secondary)]">
                      <img src={img} alt={`Property ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleImageUpload}
                    className="aspect-square rounded-lg border-2 border-dashed border-[var(--border-primary)] flex flex-col items-center justify-center gap-2 hover:border-accent-500 hover:bg-accent-50 transition-colors"
                  >
                    <Upload className="w-6 h-6 text-[var(--text-tertiary)]" />
                    <span className="text-xs text-[var(--text-tertiary)]">Add Photo</span>
                  </button>
                </div>
                {errors.images && (
                  <p className="text-xs text-error-500 mt-2">{errors.images}</p>
                )}
                <p className="text-xs text-[var(--text-tertiary)] mt-2">
                  Add at least one photo. First photo will be the cover image.
                </p>
              </div>

              {/* Submit */}
              <div className="flex items-center justify-end gap-4 pt-4">
                <Link to="/app/owner/listings">
                  <Button variant="secondary" type="button">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" loading={isSubmitting}>
                  Submit for Approval
                </Button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
