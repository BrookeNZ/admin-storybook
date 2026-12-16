import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-Bv7oeH7y.js";import{B as l}from"./Button-CbTCdts7.js";import{T as p}from"./Toast-C4io3LSE.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-VsZGM_cU.js";import"./classNames-CN4lTu6a.js";import"./NoticeShell-FQcRfId9.js";import"./IconButton-CHk2k8N2.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./useMergedRef-BlCVbb33.js";const{fn:g}=__STORYBOOK_MODULE_TEST__,L={title:"Toast",component:p,tags:["autodocs"],args:{children:'Saved "About us"',onClose:g()}},s={},o={args:{type:"success",children:'Published "About us"'}},a={args:{type:"warning",children:"Saved, but the page has a broken link"}},n={args:{type:"error",children:'Could not publish "About us"'}},t={args:{type:"success",children:'Published "About us"'},render:e=>r.jsx(p,{...e,onClose:void 0})},c={args:{type:"error",children:'Could not publish "Our guides to growing clumping and running bamboo in small city gardens" because a required field on the Content tab is empty'}},b=e=>{const[u,d]=m.useState(!1);return r.jsxs(r.Fragment,{children:[r.jsx(l,{onClick:()=>d(!0),children:"Save"}),u&&r.jsx(p,{...e,onClose:()=>d(!1)})]})},i={args:{type:"success",autoClose:6e4},render:e=>r.jsx(b,{...e}),play:async({canvas:e,userEvent:u})=>{await u.click(e.getByRole("button",{name:"Save"})),await e.findByText('Saved "About us"')}},q=["Info","Success","Warning","Error","NoClose","LongText","Arriving"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'success',
    children: 'Published "About us"'
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'warning',
    children: 'Saved, but the page has a broken link'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'error',
    children: 'Could not publish "About us"'
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'success',
    children: 'Published "About us"'
  },
  render: args => <Toast {...args} onClose={undefined} />
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'error',
    children: 'Could not publish "Our guides to growing clumping and running bamboo in small city gardens" because a required field on the Content tab is empty'
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'success',
    autoClose: 60000
  },
  render: args => <ArrivingToast {...args} />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await canvas.findByText('Saved "About us"');
  }
}`,...i.parameters?.docs?.source}}};export{i as Arriving,n as Error,s as Info,c as LongText,t as NoClose,o as Success,a as Warning,q as __namedExportsOrder,L as default};
