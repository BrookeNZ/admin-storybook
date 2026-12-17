import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as s}from"./iframe-DttwC-UU.js";import{R as n}from"./ReloginDialog-BaVtUSgZ.js";import"./preload-helper-PPVm8Dsz.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./Dialog-Dj596jN1.js";import"./Alert-DoUmv9Sd.js";import"./NoticeShell-LiXvQONe.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-DAHDVJin.js";import"./tabStripRuleContext-7OfBDBJa.js";const g=e=>e?' aria-invalid="true" aria-describedby="CMSMemberLoginForm_LoginForm_error"':"",u=`
<div class="admin-alert admin-alert--error" role="alert" id="CMSMemberLoginForm_LoginForm_error">
  <span class="admin-visually-hidden">Error</span>
  <span class="admin-alert__icon">
    <svg class="admin-icon admin-icon--md" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" focusable="false" aria-hidden="true"><path d="M12 24C5.372 24 0 18.628 0 12S5.372 0 12 0s12 5.372 12 12-5.372 12-12 12m0-9c-.83 0-1.5.67-1.5 1.5S11.17 18 12 18s1.5-.67 1.5-1.5S12.83 15 12 15m0-9c-.853 0-1.533.727-1.472 1.58l.347 4.875a1.122 1.122 0 0 0 2.24 0l.348-4.875A1.475 1.475 0 0 0 11.99 6z" /></svg>
  </span>
  <div class="admin-alert__message">The provided details don&#039;t seem to be correct. Please try again.</div>
</div>`,h=e=>`${e?u:""}
<form id="CMSMemberLoginForm_LoginForm" action="/CMSSecurity/LoginForm/" method="POST" enctype="application/x-www-form-urlencoded" class="form--no-dividers chrome-relogin-page__form" aria-label="Return to where you left off by logging back in">
  <div class="chrome-relogin-page__fields">
    <input type="hidden" name="AuthenticationMethod" value="SilverStripe\\Security\\MemberAuthenticator\\CMSMemberAuthenticator" class="hidden" id="CMSMemberLoginForm_LoginForm_AuthenticationMethod" />
    <input type="hidden" name="tempid" value="story" class="hidden" id="CMSMemberLoginForm_LoginForm_tempid" />
    <div id="CMSMemberLoginForm_LoginForm_Password_Holder" class="chrome-relogin-page__field">
      <label class="chrome-relogin-page__label" for="CMSMemberLoginForm_LoginForm_Password">Password</label>
      <input type="password" name="Password" class="text password admin-field__control" id="CMSMemberLoginForm_LoginForm_Password" required="required" aria-required="true"${g(e)} autocomplete="off" />
    </div>
    <div id="CMSMemberLoginForm_LoginForm_Remember_Holder" class="chrome-relogin-page__check">
      <input type="checkbox" name="Remember" value="1" class="checkbox admin-field__check" id="CMSMemberLoginForm_LoginForm_Remember" aria-describedby="describes-CMSMemberLoginForm_LoginForm_Remember" />
      <label for="CMSMemberLoginForm_LoginForm_Remember">Keep me signed in for 30 days</label>
      <p class="chrome-relogin-page__check-description admin-field__description" id="describes-CMSMemberLoginForm_LoginForm_Remember">You will remain authenticated on this device for 30 days. Only use this feature if you trust the device you are using.</p>
    </div>
    <input type="hidden" name="SecurityID" value="story" class="hidden" id="CMSMemberLoginForm_LoginForm_SecurityID" />
  </div>
  <div class="chrome-relogin-page__actions">
    <input type="submit" name="action_doLogin" value="Let me back in" class="action btn btn--primary btn-primary admin-button admin-button--primary" id="CMSMemberLoginForm_LoginForm_action_doLogin" />
    <a class="btn btn-secondary admin-button" href="/Security/logout/" target="_top">Log out</a>
    <a href="/Security/lostpassword/" class="cms-security__container__form__forgotPassword btn btn-secondary admin-button" target="_top">Forgot password</a>
  </div>
</form>`,_="<script>addEventListener('click', (event) => { if (event.target.closest('a')) event.preventDefault(); }); addEventListener('submit', (event) => event.preventDefault());<\/script>",m=({refused:e,theme:r,...d})=>{const i=s.useMemo(()=>{const l=Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'),p=>p.outerHTML).join(""),c=`<!DOCTYPE html><html lang="en-US" data-theme="${r}"><head><meta charset="utf-8"><base href="${document.baseURI}">${l}${_}</head><body class="chrome-relogin-page">${h(e)}</body></html>`;return URL.createObjectURL(new Blob([c],{type:"text/html"}))},[e,r]);return s.useEffect(()=>()=>URL.revokeObjectURL(i),[i]),a.jsx(n,{...d,url:i})},B={title:"Chrome/ReloginDialog",component:n,args:{url:"",onClose:()=>{}},argTypes:{url:{control:!1}},render:(e,{globals:r})=>a.jsx(m,{onClose:e.onClose,refused:!1,theme:String(r.theme)}),parameters:{docs:{description:{component:"The dialog that frames the login form after an ended session refuses a write. The story frames a copy of the login page that the server renders, with the stylesheets of the story."}}}},o={},t={render:(e,{globals:r})=>a.jsx(m,{onClose:e.onClose,refused:!0,theme:String(r.theme)})},H=["Open","RefusedPassword"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args, {
    globals
  }) => <LoginPageFrame onClose={args.onClose} refused theme={String(globals.theme)} />
}`,...t.parameters?.docs?.source}}};export{o as Open,t as RefusedPassword,H as __namedExportsOrder,B as default};
