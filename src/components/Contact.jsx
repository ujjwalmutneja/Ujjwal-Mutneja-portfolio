import { useCallback, useRef, useState } from 'react';
import * as THREE from 'three';
import { useThreeCanvas } from '../hooks/useThreeCanvas';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const canvasRef = useRef(null);

  const setupContactScene = useCallback((canvas) => {
    const cScene = new THREE.Scene();
    const width = canvas.clientWidth || 1280;
    const height = canvas.clientHeight || 600;
    const cCam = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    cCam.position.z = 4.5;

    const cRen = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    cRen.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    cRen.setSize(width, height, false);

    const sphereGeo = new THREE.SphereGeometry(2.2, 24, 18);
    const globe = new THREE.Mesh(
      sphereGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.14 })
    );
    globe.position.set(-1.8, -0.2, 0);
    cScene.add(globe);

    const onResize = () => {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 600;
      cCam.aspect = w / h;
      cCam.updateProjectionMatrix();
      cRen.setSize(w, h, false);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return {
      tick: (reducedMotion) => {
        if (!reducedMotion) globe.rotation.y += 0.002;
        cRen.render(cScene, cCam);
      },
      cleanup: () => {
        window.removeEventListener('resize', onResize);
        sphereGeo.dispose();
        cRen.dispose();
      },
    };
  }, []);

  useThreeCanvas(canvasRef, setupContactScene);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const scope = String(formData.get('scope') || '').trim();
    const message = String(formData.get('message') || '').trim();

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '820349de-9499-4126-a022-f4bb41b8e361',
          name,
          email,
          subject: `Portfolio Inquiry: ${scope} from ${name}`,
          project_type: scope,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error('Submission failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="py-section bg-surface-container-lowest border-t border-outline-variant/30 relative overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        id="contact-3d-canvas"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Have an Idea? Let&apos;s Build It.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Whether you need a scalable full-stack application, backend architecture, or a modern website through
              UrbanInk Studios, let&apos;s talk.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <a
              href="mailto:ujjwaltechie187@gmail.com"
              className="rounded-lg bg-surface-container-low/85 backdrop-blur-md border border-outline-variant/60 p-gutter-md flex items-center justify-between hover:border-primary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  mail
                </span>
                <span className="font-label text-label-md text-on-surface">ujjwaltechie187@gmail.com</span>
              </div>
              <span className="material-symbols-outlined text-base text-outline" aria-hidden="true">
                arrow_outward
              </span>
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-surface-container-low/85 backdrop-blur-md border border-outline-variant/60 p-gutter-md flex items-center justify-between hover:border-primary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  work
                </span>
                <span className="font-label text-label-md text-on-surface">LinkedIn</span>
              </div>
              <span className="material-symbols-outlined text-base text-outline" aria-hidden="true">
                arrow_outward
              </span>
            </a>

            <a
              href="https://github.com/ujjwalmutneja"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-surface-container-low/85 backdrop-blur-md border border-outline-variant/60 p-gutter-md flex items-center justify-between hover:border-primary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-tertiary" aria-hidden="true">
                  code
                </span>
                <span className="font-label text-label-md text-on-surface">GitHub</span>
              </div>
              <span className="material-symbols-outlined text-base text-outline" aria-hidden="true">
                arrow_outward
              </span>
            </a>

            <a
              href="https://www.instagram.com/urb.aninkstudio?evlk=c2djNnlmeXh2ejBt"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-surface-container-low/85 backdrop-blur-md border border-outline-variant/60 p-gutter-md flex items-center justify-between hover:border-secondary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                  auto_awesome
                </span>
                <span className="font-label text-label-md text-on-surface">Instagram / UrbanInk</span>
              </div>
              <span className="material-symbols-outlined text-base text-outline" aria-hidden="true">
                arrow_outward
              </span>
            </a>

            <a
              href="https://www.fiverr.com/urban_ink07"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-surface-container-low/85 backdrop-blur-md border border-outline-variant/60 p-gutter-md flex items-center justify-between hover:border-secondary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                  storefront
                </span>
                <span className="font-label text-label-md text-on-surface">Fiverr (@urban_ink07)</span>
              </div>
              <span className="material-symbols-outlined text-base text-outline" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="holo-card rounded-xl bg-surface-container-low/85 backdrop-blur-2xl border border-primary/35 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Your Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Alex Rivera"
                  className="rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-gutter-md py-3 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Email Address</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="alex@company.com"
                  className="rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-gutter-md py-3 font-body text-body-md"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Project Type</span>
              <select
                name="scope"
                className="rounded bg-surface-container-lowest border border-outline-variant text-on-surface focus:border-primary focus:ring-1 focus:ring-primary px-gutter-md py-3 font-body text-body-md"
              >
                <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                <option value="UrbanInk Studios Website">UrbanInk Studios Business Website</option>
                <option value="Backend / API Engineering">Backend &amp; API Architecture</option>
                <option value="Automation & Integrations">Business Automation &amp; WhatsApp Ordering</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Project Brief</span>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell me about what you are building, your timeline, and goals..."
                className="rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-gutter-md py-3 font-body text-body-md"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary-container text-on-primary-container font-label font-medium hover:bg-primary hover:text-on-primary transition-colors duration-state-change disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  send
                </span>
                <span className="font-label text-label-lg">
                  {status === 'sending' ? 'Sending...' : 'Send Inquiry'}
                </span>
              </button>
              {status === 'success' && (
                <p id="form-status" role="status" className="font-label text-label-md text-tertiary">
                  Message sent! Ujjwal will respond shortly.
                </p>
              )}
              {status === 'error' && (
                <p id="form-status" role="alert" className="font-label text-label-md text-error">
                  Could not send right now. Please email{' '}
                  <a href="mailto:ujjwaltechie187@gmail.com" className="underline text-primary">
                    ujjwaltechie187@gmail.com
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
