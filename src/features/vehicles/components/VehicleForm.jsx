import { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { categories } from '@/data/categories';
import { locations } from '@/data/locations';
import { FUEL_TYPES, TRANSMISSION_TYPES } from '@/utils/constants';

export function VehicleForm({ initialData = {}, onSubmit, submitLabel = 'Save Vehicle' }) {
  const [form, setForm] = useState({
    make: initialData.make || '',
    model: initialData.model || '',
    year: initialData.year || 2025,
    category: initialData.category || 'Electric',
    pricePerDay: initialData.pricePerDay || 95,
    location: initialData.location || 'Addis Ababa',
    transmission: initialData.transmission || 'Automatic',
    fuelType: initialData.fuelType || 'Electric',
    seats: initialData.seats || 5,
    mileage: initialData.mileage || '310 mi range',
    image: initialData.image || '/images/cars/tesla-model-3.svg',
    description: initialData.description || '',
    available: initialData.available ?? true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.({
      ...form,
      year: Number(form.year),
      pricePerDay: Number(form.pricePerDay),
      seats: Number(form.seats),
      gallery: [form.image],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <div className="grid grid-2">
        <Input
          label="Make"
          required
          value={form.make}
          onChange={(e) => setForm({ ...form, make: e.target.value })}
          placeholder="Tesla"
        />
        <Input
          label="Model"
          required
          value={form.model}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
          placeholder="Model Y Performance"
        />
      </div>

      <div className="grid grid-3">
        <Input
          label="Year"
          type="number"
          min="2015"
          max="2027"
          required
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
        />
        <Input
          label="Price / Day (USD)"
          type="number"
          min="25"
          required
          value={form.pricePerDay}
          onChange={(e) => setForm({ ...form, pricePerDay: e.target.value })}
        />
        <Input
          label="Seats"
          type="number"
          min="2"
          max="9"
          required
          value={form.seats}
          onChange={(e) => setForm({ ...form, seats: e.target.value })}
        />
      </div>

      <div className="grid grid-2">
        <Select
          label="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          options={categories.map((c) => c.name)}
        />
        <Select
          label="City Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          options={locations.map((l) => l.city)}
        />
      </div>

      <div className="grid grid-3">
        <Select
          label="Transmission"
          value={form.transmission}
          onChange={(e) => setForm({ ...form, transmission: e.target.value })}
          options={TRANSMISSION_TYPES}
        />
        <Select
          label="Fuel / Power"
          value={form.fuelType}
          onChange={(e) => setForm({ ...form, fuelType: e.target.value })}
          options={FUEL_TYPES}
        />
        <Input
          label="Range / MPG"
          value={form.mileage}
          onChange={(e) => setForm({ ...form, mileage: e.target.value })}
        />
      </div>

      <Input
        label="Image Path"
        value={form.image}
        onChange={(e) => setForm({ ...form, image: e.target.value })}
      />

      <div className="form-group">
        <label htmlFor="veh-desc" className="form-label">
          Description
        </label>
        <textarea
          id="veh-desc"
          rows={3}
          className="form-control"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Highlight driving dynamics, charging perks, and interior comfort..."
        />
      </div>

      <label className="flex" style={{ alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={form.available}
          onChange={(e) => setForm({ ...form, available: e.target.checked })}
        />
        <span className="text-sm">Available for instant booking</span>
      </label>

      <div>
        <Button type="submit" size="lg">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

export default VehicleForm;
