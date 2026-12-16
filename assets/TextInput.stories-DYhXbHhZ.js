import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as l}from"./iframe-CE24dKuq.js";import{T as h}from"./TextInput-DOYmpj5P.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";const M={title:"TextInput",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},r=({initial:m="",...c})=>{const[u,d]=l.useState(m);return e.jsx(h,{id:"Form_Dialog_Title",label:"Page name",value:u,onChange:d,...c})},t={render:()=>e.jsx(r,{initial:"About us"})},o={render:()=>e.jsx(r,{initial:"About us",description:"Shown in the site tree and the browser tab"})},a={render:()=>e.jsx(r,{error:"Page name is required"})},i={render:()=>e.jsx(r,{initial:"About us",readOnly:!0})},s={render:()=>e.jsx(r,{initial:"About us",disabled:!0})},n={render:()=>e.jsx(r,{initial:"about-us",tip:{content:"Special characters are converted or removed automatically."}})},p={render:()=>e.jsx(r,{initial:"About us",labelTip:{content:"The name shown in the site tree.",importance:"high"},rightLabel:"Shown in the browser tab"})},N=["Default","WithDescription","Invalid","ReadOnly","Disabled","WithTip","WithLabelTipAndRightLabel"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
