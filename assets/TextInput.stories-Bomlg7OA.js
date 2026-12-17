import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as l}from"./iframe-BMSGWWAs.js";import{T as h}from"./TextInput-Bgmk6MpU.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldHolder-BPWh7xzu.js";import"./ErrorText-Cx78Md8a.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./i18n-gcXbswCU.js";import"./Tip-NblT_GNs.js";import"./IconButton-xNvoL6JL.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./Popover-DgB9ut_9.js";import"./Button-BzBhpIhy.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BCxRv_AE.js";import"./useMergedRef-DqgUDf9q.js";import"./AnchoredLayer-C5hzaDO8.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";const M={title:"TextInput",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},r=({initial:m="",...c})=>{const[u,d]=l.useState(m);return e.jsx(h,{id:"Form_Dialog_Title",label:"Page name",value:u,onChange:d,...c})},t={render:()=>e.jsx(r,{initial:"About us"})},o={render:()=>e.jsx(r,{initial:"About us",description:"Shown in the site tree and the browser tab"})},a={render:()=>e.jsx(r,{error:"Page name is required"})},i={render:()=>e.jsx(r,{initial:"About us",readOnly:!0})},s={render:()=>e.jsx(r,{initial:"About us",disabled:!0})},n={render:()=>e.jsx(r,{initial:"about-us",tip:{content:"Special characters are converted or removed automatically."}})},p={render:()=>e.jsx(r,{initial:"About us",labelTip:{content:"The name shown in the site tree.",importance:"high"},rightLabel:"Shown in the browser tab"})},N=["Default","WithDescription","Invalid","ReadOnly","Disabled","WithTip","WithLabelTipAndRightLabel"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
