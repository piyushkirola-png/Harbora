'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Icon from '@/components/ui/AppIcon';
import { useSubscribeMutation } from '@/store/api/subscriptionApi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [subscribe, { isLoading }] = useSubscribeMutation();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await subscribe({ email }).unwrap();
      alert('Successfully subscribed to newsletter!');
      setEmail('');
    } catch (error: any) {
      alert(error?.data?.message || 'Subscription failed. Please try again.');
    }
  };

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-white border-t border-[#E5E5E5]">
      <div className="mx-auto w-full px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-6">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/assets/images/logo.png"
                alt="Harbora"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-heading text-xl font-bold text-[#2C1A60]">Harbora</span>
            </div>
            <p className="text-sm text-[#6B6B6B] mb-4">
              Premium fashion clothing, casual wear, ethnic wear, jeans, and curated style
              essentials for every occasion.
            </p>
            <p className="text-sm font-medium text-[#2C1A60] mb-6">
              ✦ Curated with love for your home ✦
            </p>

            <div>
              <h4 className="font-semibold text-[#2C1A60] mb-3">Stay Inspired</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-[#E5E5E5] rounded-md bg-[#FAFAFA] text-[#2C1A60] placeholder:text-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#2C1A60]"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-4 py-2 bg-[#2C1A60] text-white text-sm font-medium rounded-md hover:scale-[0.97] hover:bg-[#1D1045] transition-smooth disabled:opacity-50"
                >
                  {isLoading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
              <p className="text-xs text-[#6B6B6B] mt-2">No spam, unsubscribe anytime</p>
            </div>
          </div>

          {/* Quick Links - Mobile */}
          <div className="lg:hidden">
            <button
              onClick={() => toggleSection('quickLinks')}
              className="flex w-full items-center justify-between py-2 font-semibold text-[#2C1A60]"
            >
              Quick Links
              <Icon
                name={openSection === 'quickLinks' ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                size={16}
              />
            </button>
            {openSection === 'quickLinks' && (
              <ul className="mt-2 space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Shop
                  </Link>
                </li>
                {/* <li><Link href="/products" className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth">Categories</Link></li> */}
                <li>
                  <Link
                    href="/about"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            )}
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => toggleSection('categories')}
              className="flex w-full items-center justify-between py-2 font-semibold text-[#2C1A60]"
            >
              Categories
              <Icon
                name={openSection === 'categories' ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                size={16}
              />
            </button>
            {openSection === 'categories' && (
              <ul className="mt-2 space-y-2 text-sm">
                <li>
                  <Link
                    href="/products/men-apparel"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Men Apparel
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/men-footwear"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Men Footwear
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/women-apparel"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Women Apparel
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/women-footwear"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Women Footwear
                  </Link>
                </li>
              </ul>
            )}
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => toggleSection('support')}
              className="flex w-full items-center justify-between py-2 font-semibold text-[#2C1A60]"
            >
              Support
              <Icon
                name={openSection === 'support' ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                size={16}
              />
            </button>
            {openSection === 'support' && (
              <ul className="mt-2 space-y-2 text-sm">
                <li>
                  <Link
                    href="/faqs"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shipping-delivery"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Shipping & Delivery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/return-policy"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Return & Refund Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/order-tracking"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Order Tracking
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            )}
          </div>

          {/* Quick Links - Desktop */}
          <div className="hidden lg:block">
            <h4 className="font-semibold text-[#2C1A60] mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="hidden lg:block">
            <h4 className="font-semibold text-[#2C1A60] mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products/men-apparel"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Men Apparel
                </Link>
              </li>
              <li>
                <Link
                  href="/products/men-footwear"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Men Footwear
                </Link>
              </li>
              <li>
                <Link
                  href="/products/men-accessories"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Men Accessories
                </Link>
              </li>
              <li>
                <Link
                  href="/products/women-apparel"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Women Apparel
                </Link>
              </li>
              <li>
                <Link
                  href="/products/women-footwear"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Women Footwear
                </Link>
              </li>
              <li>
                <Link
                  href="/products/women-accessories"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Women Accessories
                </Link>
              </li>
            </ul>
          </div>

          <div className="hidden lg:block">
            <h4 className="font-semibold text-[#2C1A60] mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/faqs"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping-delivery"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/order-tracking"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-[#6B6B6B] hover:text-primary-foreground transition-smooth"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-semibold text-[#2C1A60] mb-4">Contact & Follow</h4>
            <div className="space-y-2 text-sm text-[#6B6B6B]">
              <p className="flex items-center gap-2">
                <Icon name="PhoneIcon" size={16} />
                +91 9205195112
              </p>
              <p className="flex items-center gap-2">
                <Icon name="EnvelopeIcon" size={16} />
                contact@harbora.online
              </p>
              <p className="flex items-center gap-2">
                <Icon name="ClockIcon" size={16} />
                Mon-Sat: 10 AM - 7 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#E5E5E5] bg-[#FAFAFA]">
        <div className="mx-auto w-full px-4 py-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-[#6B6B6B]">
              © {new Date().getFullYear()} Harbora Private Limited. All Rights Reserved.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-xs text-[#6B6B6B]">We Accept:</span>
              <div className="flex items-center space-x-3">
                <Image
                  src="/assets/payments/visa.png"
                  alt="Visa"
                  width={40}
                  height={25}
                  className="h-7 w-auto object-contain"
                />
                <Image
                  src="/assets/payments/rupay.png"
                  alt="RuPay"
                  width={40}
                  height={25}
                  className="h-7 w-auto object-contain"
                />
                <Image
                  src="/assets/payments/upi.png"
                  alt="UPI"
                  width={40}
                  height={25}
                  className="h-7 w-auto object-contain"
                />
                <Image
                  src="/assets/payments/cod.png"
                  alt="Cash on Delivery"
                  width={40}
                  height={25}
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
