import { useState, useRef } from 'react';
import './ContactForm.css';

interface FormData {
  name: string;
  email: string;
  message: string;
}

type Status = '' | 'success' | 'error' | 'loading';

interface ValidationRules {
  required: (value: string) => boolean | string;
  email: (value: string) => boolean | string;
}

const rules: ValidationRules = {
  required: (value) => !!value || 'This field is required.',
  email: (value) =>
    value.includes('@') && value.includes('.') ? true : 'Please enter a valid email.',
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<Status>('');
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (name: keyof FormData, value: string): string => {
    if (name === 'name' || name === 'message') {
      const result = rules.required(value);
      return typeof result === 'string' ? result : '';
    }

    if (name === 'email') {
      const requiredCheck = rules.required(value);
      if (typeof requiredCheck === 'string') return requiredCheck;
      const emailCheck = rules.email(value);
      return typeof emailCheck === 'string' ? emailCheck : '';
    }

    return '';
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    let isValid = true;

    Object.entries(form).forEach(([key, value]) => {
      const error = validateField(key as keyof FormData, value);
      if (error) {
        newErrors[key as keyof FormData] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setStatus('loading');

    try {
      const res = await fetch('https://formspree.io/f/mbjeabyy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
        setErrors({});
        if (formRef.current) {
          formRef.current.reset();
        }
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="contact-form-container">
      <form ref={formRef} onSubmit={handleSubmit} className="form">
        {/* Name */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`form-input ${errors.name ? 'form-input-error' : ''}`}
          />
          {errors.name && (
            <span className="form-error">{errors.name}</span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={`form-input ${errors.email ? 'form-input-error' : ''}`}
          />
          {errors.email && (
            <span className="form-error">{errors.email}</span>
          )}
        </div>

        {/* Message */}
        <div className="form-group">
          <label htmlFor="message" className="form-label">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            rows={4}
            className={`form-textarea ${errors.message ? 'form-input-error' : ''}`}
          />
          {errors.message && (
            <span className="form-error">{errors.message}</span>
          )}
        </div>

        <div className="form-footer">
          <button
            type="submit"
            disabled={isLoading}
            className="form-submit"
          >
            {isLoading ? 'Sending…' : 'Send'}
          </button>

          {status === 'success' && (
            <p className="form-status form-status-success">
              Sent. I'll get back to you soon.
            </p>
          )}

          {status === 'error' && (
            <p className="form-status form-status-error">
              That didn't go through — try again, or reach me on LinkedIn instead.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
