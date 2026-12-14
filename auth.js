const authPages={
 login:`<div class="auth-card">
  <a class="auth-brand" href="index.html"><span class="auth-brand-icon"><i class="bi bi-shield-check"></i></span><span><strong>FIREGUARD</strong><small>Industrial safety operations</small></span></a>
  <div class="auth-heading"><span class="auth-eyebrow">INDUSTRY OFFICIALS</span><h1>Welcome back</h1><p>Sign in to continue to your operations workspace.</p></div>
  <div class="auth-note"><i class="bi bi-info-circle"></i><span><strong>Local access only.</strong> Any valid email and non-empty password opens the workspace. Identity is not verified, and your password is never saved.</span></div>
  <div id="authMessage" aria-live="polite"></div>
  <form id="authForm" novalidate>
   <div class="mb-3"><label class="form-label" for="email">Work email</label><div class="auth-input-wrap"><i class="bi bi-envelope"></i><input id="email" name="email" class="form-control" type="email" placeholder="name@company.com" autocomplete="username" required></div></div>
   <div class="mb-2"><div class="d-flex justify-content-between align-items-center"><label class="form-label" for="password">Password</label><a href="reset-password.html" class="auth-inline-link">Forgot password?</a></div><div class="auth-input-wrap"><i class="bi bi-lock"></i><input id="password" name="password" class="form-control" type="password" placeholder="Enter your password" autocomplete="current-password" required><button type="button" class="password-toggle" data-toggle-password="password" aria-label="Show password"><i class="bi bi-eye"></i></button></div></div>
   <button class="btn btn-primary w-100 auth-submit" type="submit">Continue to workspace <i class="bi bi-arrow-right ms-1"></i></button>
  </form>
  <div class="auth-divider"><span>NEW TO FIREGUARD?</span></div><a class="btn btn-dark-subtle w-100" href="register.html">Create access profile</a>
  <p class="auth-footer-copy">Need an overview? <a href="index.html">View the workspace</a></p>
  <div class="auth-back-link"><a href="index.html"><i class="bi bi-arrow-left me-1"></i>Back to FIREGUARD</a></div>
 </div>`,
 register:`<div class="auth-card auth-card-wide">
  <a class="auth-brand" href="index.html"><span class="auth-brand-icon"><i class="bi bi-shield-check"></i></span><span><strong>FIREGUARD</strong><small>Industrial safety operations</small></span></a>
  <div class="auth-heading"><span class="auth-eyebrow">OFFICIAL ACCESS</span><h1>Register your details</h1><p>Enter your organization and role information to continue.</p></div>
  <div class="auth-note"><i class="bi bi-info-circle"></i><span><strong>Browser-only access.</strong> This page does not create or verify an account. Your details and passwords are not sent to a service.</span></div>
  <div id="authMessage" aria-live="polite"></div>
  <form id="authForm" novalidate>
   <div class="row g-3">
    <div class="col-md-6"><label class="form-label" for="fullName">Full name</label><input id="fullName" name="fullName" class="form-control" autocomplete="name" placeholder="Your name" required></div>
    <div class="col-md-6"><label class="form-label" for="workEmail">Work email</label><input id="workEmail" name="email" class="form-control" type="email" autocomplete="email" placeholder="name@company.com" required></div>
    <div class="col-md-6"><label class="form-label" for="organization">Organization</label><input id="organization" name="organization" class="form-control" placeholder="Company or facility name" required></div>
    <div class="col-md-6"><label class="form-label" for="role">Official role</label><select id="role" name="role" class="form-select" required><option value="">Select your role</option><option>Facility Safety Officer</option><option>Industrial Supervisor</option><option>Emergency Coordinator</option><option>Read-only Auditor</option></select></div>
    <div class="col-md-6"><label class="form-label" for="newPassword">Create password</label><div class="auth-input-wrap"><i class="bi bi-lock"></i><input id="newPassword" name="password" class="form-control" type="password" autocomplete="new-password" minlength="10" placeholder="At least 10 characters" required><button type="button" class="password-toggle" data-toggle-password="newPassword" aria-label="Show password"><i class="bi bi-eye"></i></button></div></div>
    <div class="col-md-6"><label class="form-label" for="confirmPassword">Confirm password</label><div class="auth-input-wrap"><i class="bi bi-lock"></i><input id="confirmPassword" name="confirmPassword" class="form-control" type="password" autocomplete="new-password" minlength="10" placeholder="Enter password again" required><button type="button" class="password-toggle" data-toggle-password="confirmPassword" aria-label="Show password"><i class="bi bi-eye"></i></button></div></div>
   </div>
   <button class="btn btn-primary w-100 auth-submit mt-4" type="submit">Continue to workspace <i class="bi bi-arrow-right ms-1"></i></button>
  </form>
  <p class="auth-footer-copy">Already have access? <a href="login.html">Return to sign in</a></p>
  <div class="auth-back-link"><a href="index.html"><i class="bi bi-arrow-left me-1"></i>Back to FIREGUARD</a></div>
 </div>`,
 reset:`<div class="auth-card">
  <a class="auth-brand" href="index.html"><span class="auth-brand-icon"><i class="bi bi-shield-check"></i></span><span><strong>FIREGUARD</strong><small>Industrial safety operations</small></span></a>
  <div class="auth-reset-icon"><i class="bi bi-key"></i></div><div class="auth-heading"><span class="auth-eyebrow">ACCOUNT SUPPORT</span><h1>Reset your password</h1><p>Enter your work email to request a password reset link.</p></div>
  <div class="auth-note"><i class="bi bi-exclamation-circle"></i><span><strong>Email delivery is not configured.</strong> This page cannot send a reset link or verify account ownership.</span></div>
  <div id="authMessage" aria-live="polite"></div>
  <form id="authForm" novalidate><div class="mb-3"><label class="form-label" for="email">Work email</label><div class="auth-input-wrap"><i class="bi bi-envelope"></i><input id="email" name="email" class="form-control" type="email" autocomplete="email" placeholder="name@company.com" required></div></div><button class="btn btn-primary w-100 auth-submit" type="submit">Request reset link <i class="bi bi-arrow-right ms-1"></i></button></form>
  <p class="auth-footer-copy">Remembered your password? <a href="login.html">Return to sign in</a></p>
  <div class="auth-back-link"><a href="index.html"><i class="bi bi-arrow-left me-1"></i>Back to FIREGUARD</a></div>
 </div>`
};

document.addEventListener('DOMContentLoaded',()=>{
 const app=document.getElementById('authApp'),page=document.body.dataset.authPage;
 app.innerHTML=`<div class="auth-layout"><section class="auth-side-panel"><div class="auth-side-content"><div class="auth-side-emblem"><i class="bi bi-fire"></i></div><span class="auth-eyebrow">INDUSTRIAL FIRE MONITORING</span><h2>One workspace for a safer operation.</h2><p>Review facility activity, organize incident records, and keep teams aligned with clear operational information.</p><div class="auth-side-feature"><i class="bi bi-geo-alt"></i><span>Facility site map</span></div><div class="auth-side-feature"><i class="bi bi-thermometer-half"></i><span>Temperature monitoring</span></div><div class="auth-side-feature"><i class="bi bi-clipboard2-check"></i><span>Incident and response records</span></div></div><div class="auth-side-bottom"><span>FIREGUARD · Operations workspace</span><a href="emergency-guide.html">Emergency guide</a></div></section><section class="auth-form-panel">${authPages[page]||authPages.login}</section></div>`;
 document.querySelectorAll('[data-toggle-password]').forEach(button=>button.addEventListener('click',()=>{
  const input=document.getElementById(button.dataset.togglePassword),show=input.type==='password';input.type=show?'text':'password';button.setAttribute('aria-label',show?'Hide password':'Show password');button.innerHTML=`<i class="bi bi-eye${show?'-slash':''}"></i>`;
 }));
 const form=document.getElementById('authForm');
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const message=document.getElementById('authMessage');
  if(page==='register'&&document.getElementById('newPassword').value!==document.getElementById('confirmPassword').value){
   message.innerHTML='<div class="alert alert-warning auth-feedback" role="alert">The passwords do not match. Check both fields and try again.</div>';return;
  }
  if(page==='reset'){
   message.innerHTML='<div class="alert alert-warning auth-feedback" role="alert">No reset email was sent. Password recovery requires an email service and account verification.</div>';return;
  }
  try{
   const email=form.elements.email.value.trim();
   sessionStorage.setItem('fg_active_email',email);
   if(document.getElementById('password'))document.getElementById('password').value='';
   if(document.getElementById('newPassword'))document.getElementById('newPassword').value='';
   if(document.getElementById('confirmPassword'))document.getElementById('confirmPassword').value='';
   location.href='index.html';
  }catch(error){
   console.error('Unable to start a local access session',error);
   message.innerHTML='<div class="alert alert-danger auth-feedback" role="alert">Browser session storage is unavailable. Enable storage for this site and try again.</div>';
  }
 });
});
