import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as l}from"./iframe-Bv7oeH7y.js";import{T as h}from"./TextInput-ibR_00l6.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldHolder-BAIccFL0.js";import"./ErrorText-C1kFiAgr.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./Tip-D0LzvzIX.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-vi8BseNf.js";import"./useMergedRef-BlCVbb33.js";import"./AnchoredLayer-6FJVHbS0.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";const M={title:"TextInput",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},r=({initial:m="",...c})=>{const[u,d]=l.useState(m);return e.jsx(h,{id:"Form_Dialog_Title",label:"Page name",value:u,onChange:d,...c})},t={render:()=>e.jsx(r,{initial:"About us"})},o={render:()=>e.jsx(r,{initial:"About us",description:"Shown in the site tree and the browser tab"})},a={render:()=>e.jsx(r,{error:"Page name is required"})},i={render:()=>e.jsx(r,{initial:"About us",readOnly:!0})},s={render:()=>e.jsx(r,{initial:"About us",disabled:!0})},n={render:()=>e.jsx(r,{initial:"about-us",tip:{content:"Special characters are converted or removed automatically."}})},p={render:()=>e.jsx(r,{initial:"About us",labelTip:{content:"The name shown in the site tree.",importance:"high"},rightLabel:"Shown in the browser tab"})},N=["Default","WithDescription","Invalid","ReadOnly","Disabled","WithTip","WithLabelTipAndRightLabel"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" />
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" description="Shown in the site tree and the browser tab" />
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory error="Page name is required" />
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" readOnly />
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" disabled />
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="about-us" tip={{
    content: 'Special characters are converted or removed automatically.'
  }} />
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" labelTip={{
    content: 'The name shown in the site tree.',
    importance: 'high'
  }} rightLabel="Shown in the browser tab" />
}`,...p.parameters?.docs?.source}}};export{t as Default,s as Disabled,a as Invalid,i as ReadOnly,o as WithDescription,p as WithLabelTipAndRightLabel,n as WithTip,N as __namedExportsOrder,M as default};
