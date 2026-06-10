<template>
  <section class="contact">

    <div class="contact-header">
      <span class="section-tag">04 — Contact</span>
      <h2 class="section-title">Let's make<br>something<br><span class="accent">great.</span></h2>
    </div>

    <div class="row q-col-gutter-xl">

      <!-- LEFT -->
      <div class="col-12 col-md-5">
        <p class="contact-intro">
          Open to <strong>freelance projects</strong>, full-time roles, internships and collaborations. If you have something in mind — I want to hear it.
        </p>

        <div class="column q-gutter-sm">
          <a href="mailto:eisrael062@gmail.com" class="contact-link">
            <div class="link-icon"><i class="fa-solid fa-envelope"></i></div>
            <div class="link-body">
              <div class="link-label">Email</div>
              <div class="link-val">eisrael062@gmail.com</div>
            </div>
            <span class="link-arrow">↗︎</span>
          </a>

          <a href="https://instagram.com/yisradev" target="_blank" class="contact-link">
            <div class="link-icon"><i class="fa-brands fa-instagram"></i></div>
            <div class="link-body">
              <div class="link-label">Instagram</div>
              <div class="link-val">@yisradev</div>
            </div>
            <span class="link-arrow">↗︎</span>
          </a>

          <a href="https://github.com/israelidev" target="_blank" class="contact-link">
            <div class="link-icon"><i class="fa-brands fa-github"></i></div>
            <div class="link-body">
              <div class="link-label">GitHub</div>
              <div class="link-val">github.com/israelidev</div>
            </div>
            <span class="link-arrow">↗︎</span>
          </a>

          <a href="https://linkedin.com/in/israelidev" target="_blank" class="contact-link">
            <div class="link-icon"><i class="fa-brands fa-linkedin-in"></i></div>
            <div class="link-body">
              <div class="link-label">LinkedIn</div>
              <div class="link-val">linkedin.com/in/israelidev</div>
            </div>
            <span class="link-arrow">↗︎</span>
          </a>
        </div>
      </div>

      <!-- RIGHT — FORM -->
      <div class="col-12 col-md-7">
        <div class="contact-form">

          <div class="row q-col-gutter-md">
            <div class="col-12 col-sm-6">
              <div class="form-field">
                <label>Name</label>
                <input v-model="form.name" type="text" placeholder="Your name" required />
              </div>
            </div>
            <div class="col-12 col-sm-6">
              <div class="form-field">
                <label>Email</label>
                <input v-model="form.email" type="email" placeholder="your@email.com" required />
              </div>
            </div>
          </div>

          <div class="form-field">
            <label>Subject</label>
            <input v-model="form.subject" type="text" placeholder="What is this about?" />
          </div>

          <div class="form-field">
            <label>Message</label>
            <textarea
              v-model="form.message"
              placeholder="Tell me about your project, idea or opportunity..."
              rows="6"
              required
            ></textarea>
          </div>

          <button class="submit-btn" :class="{ sending: sending }" :disabled="sending" @click="handleSubmit">
            {{ sending ? 'Sending...' : 'Send message →' }}
          </button>

          <div v-if="sent" class="success-msg">
            ✓ Message sent! I'll get back to you soon.
          </div>

          <div v-if="error" class="error-msg">
            ✗ Something went wrong. Please try again or email me directly.
          </div>

        </div>
      </div>

    </div>

    <!-- FOOTER -->
    <div class="row items-center justify-between q-mt-xl footer">
      <span class="gt-xs">© 2025 — Israel d'oliveira</span>
      <span>Built with <strong>Quasar + Vue 3</strong></span>
      <span class="gt-xs">Crafted with intention ✦</span>
    </div>

  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
import emailjs from '@emailjs/browser'

const SERVICE_ID  = 'service_76n8mbr'
const TEMPLATE_ID = 'template_x0uvi93'
const PUBLIC_KEY  = 'byIim1E41HUgxlzaf'

const sending = ref(false)
const sent    = ref(false)
const error   = ref(false)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const handleSubmit = async () => {
  if (!form.name || !form.email || !form.message) return

  sending.value = true
  error.value   = false
  sent.value    = false

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name:  form.name,
        from_email: form.email,
        subject:    form.subject || 'No subject',
        message:    form.message,
        date:       new Date().toLocaleDateString(),
        time:       new Date().toLocaleTimeString(),
      },
      PUBLIC_KEY
    )

    sent.value    = true
    form.name     = ''
    form.email    = ''
    form.subject  = ''
    form.message  = ''

    setTimeout(() => { sent.value = false }, 5000)

  } catch (err) {
    console.error('EmailJS error:', err)
    error.value = true
    setTimeout(() => { error.value = false }, 5000)

  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.contact {
  padding: 100px clamp(24px, 8vw, 120px) 60px;
  background: var(--bg-primary);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  transition: background 0.4s;
}
.contact-header { margin-bottom: 64px; }
.section-tag {
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 700;
  font-family: 'Manrope', sans-serif;
  display: block;
  margin-bottom: 14px;
}
.section-title {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(48px, 7vw, 80px);
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -2px;
  line-height: 1.05;
}
.section-title .accent { color: var(--accent); }
.contact-intro {
  font-size: 18px;
  color: var(--text-secondary);
  line-height: 1.85;
  font-family: 'Manrope', sans-serif;
  font-weight: 300;
  margin-bottom: 32px;
}
.contact-intro strong { color: var(--text-primary); font-weight: 700; }
.contact-link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  text-decoration: none;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
}
.contact-link:hover {
  background: rgba(232,212,77,0.06);
  border-color: rgba(232,212,77,0.2);
  transform: translateX(4px);
}
.link-icon {
  width: 42px; height: 42px;
  border-radius: 10px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px;
  color: var(--text-primary);
  flex-shrink: 0;
}
.link-label {
  font-size: 11px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
  margin-bottom: 2px;
}
.link-val {
  font-size: 14px;
  color: var(--text-primary);
  font-family: 'Manrope', sans-serif;
  font-weight: 500;
}
.link-arrow {
  font-size: 18px;
  color: var(--text-muted);
  margin-left: auto;
  font-family: sans-serif;
  transition: color 0.2s, transform 0.2s;
}
.contact-link:hover .link-arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.form-field label {
  font-size: 13px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
}
.form-field input,
.form-field textarea {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px 18px;
  color: var(--text-primary);
  font-family: 'Manrope', sans-serif;
  font-size: 15px;
  font-weight: 300;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
  resize: none;
  width: 100%;
}
.form-field input::placeholder,
.form-field textarea::placeholder { color: var(--text-muted); }
.form-field input:focus,
.form-field textarea:focus {
  border-color: rgba(232,212,77,0.4);
  background: rgba(255,255,255,0.06);
}
.submit-btn {
  background: var(--accent);
  color: #111;
  border: none;
  padding: 17px 36px;
  border-radius: 100px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  font-family: 'Manrope', sans-serif;
  transition: background 0.2s, transform 0.2s;
  align-self: flex-start;
  margin-top: 4px;
}
.submit-btn:hover { background: #fff; transform: translateY(-2px); }
.submit-btn.sending { opacity: 0.7; cursor: not-allowed; }
.success-msg {
  font-size: 15px;
  color: #4CAF82;
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
  padding: 14px 20px;
  background: rgba(76,175,130,0.1);
  border: 1px solid rgba(76,175,130,0.25);
  border-radius: 12px;
}
.error-msg {
  font-size: 15px;
  color: #F38BA8;
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
  padding: 14px 20px;
  background: rgba(243,139,168,0.1);
  border: 1px solid rgba(243,139,168,0.25);
  border-radius: 12px;
}
.footer {
  margin-top: 80px;
  padding-top: 32px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  color: var(--text-muted);
  font-family: 'Manrope', sans-serif;
}
.footer strong { color: var(--text-secondary); font-weight: 600; }

@media (max-width: 599px) {
  .submit-btn { width: 100%; text-align: center; }
}
</style>