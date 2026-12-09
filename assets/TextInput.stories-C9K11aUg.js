import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-Bp4XEeWu.js";import{T as l}from"./TextInput-BSTOLBcP.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./i18n-gcXbswCU.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";const z={title:"TextInput",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},r=({initial:p="",...c})=>{const[m,u]=d.useState(p);return e.jsx(l,{id:"Form_Dialog_Title",label:"Page name",value:m,onChange:u,...c})},t={render:()=>e.jsx(r,{initial:"About us"})},o={render:()=>e.jsx(r,{initial:"About us",description:"Shown in the site tree and the browser tab"})},a={render:()=>e.jsx(r,{error:"Page name is required"})},i={render:()=>e.jsx(r,{initial:"About us",disabled:!0})},s={render:()=>e.jsx(r,{initial:"about-us",tip:{content:"Special characters are converted or removed automatically."}})},n={render:()=>e.jsx(r,{initial:"About us",labelTip:{content:"The name shown in the site tree.",importance:"high"},rightLabel:"Shown in the browser tab"})},B=["Default","WithDescription","Invalid","Disabled","WithTip","WithLabelTipAndRightLabel"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" />
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" description="Shown in the site tree and the browser tab" />
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory error="Page name is required" />
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" disabled />
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="about-us" tip={{
    content: 'Special characters are converted or removed automatically.'
  }} />
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <TextInputStory initial="About us" labelTip={{
    content: 'The name shown in the site tree.',
    importance: 'high'
  }} rightLabel="Shown in the browser tab" />
}`,...n.parameters?.docs?.source}}};export{t as Default,i as Disabled,a as Invalid,o as WithDescription,n as WithLabelTipAndRightLabel,s as WithTip,B as __namedExportsOrder,z as default};
