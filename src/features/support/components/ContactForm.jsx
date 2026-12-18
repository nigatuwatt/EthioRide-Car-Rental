import { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { useNotifications } from '@/context/NotificationContext';

export function ContactForm() {
  const { notify } = useNotifications();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    notify({
      title: 'Message Sent',
      message: 'Our support specialists will reply within 2 business hours.',
      type: 'success',
    });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body flex" style={{ flexDirection: 'column', gap: '1rem' }}>
      <h3>Send Us a Message</h3>
      <div className="grid grid-2">
        <Input
          label="Full Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <Input
        label="Subject"
        required
        value={form.subject}
        onChange={(e) => setForm({ ...form, subject: e.target.value })}
      />
      <div className="form-group">
        <label htmlFor="support-msg" className="form-label">
          Message
        </label>
        <textarea
          id="support-msg"
          rows={4}
          required
          className="form-control"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>
      <div>
        <Button type="submit">Submit Ticket</Button>
      </div>
    </form>
  );
}

export default ContactForm;
