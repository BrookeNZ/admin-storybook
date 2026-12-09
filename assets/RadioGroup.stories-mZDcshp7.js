import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as b}from"./iframe-Bp4XEeWu.js";import{R as y}from"./RadioGroup-CYw8r4I-.js";import{d as s}from"./icons-DOjFVvtC.js";import"./preload-helper-PPVm8Dsz.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./describedBy-C2HmAjFO.js";const G={title:"RadioGroup",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},m="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",c=[{value:"Page",label:"Page",icon:e.jsx(s,{}),description:"A plain page of content"},{value:"BlogPage",label:"Blog",icon:e.jsx(s,{}),description:"A page that lists its blog posts"},{value:"RedirectorPage",label:"Redirector page",icon:e.jsx(s,{}),description:"Sends visitors to another page or address"},{value:"VirtualPage",label:"Virtual page",icon:e.jsx(s,{}),disabled:!0}],r=({initial:o="Page",options:a=c,...u})=>{const[g,x]=b.useState(o);return e.jsx(y,{id:"Form_Dialog_ClassName",name:"ClassName",label:"Page type",options:a,value:g,onChange:x,...u})},n={render:()=>e.jsx(r,{})},t={render:()=>e.jsx(r,{options:c.map(({value:o,label:a})=>({value:o,label:a}))})},i={render:()=>e.jsx(r,{initial:null,error:"Choose a page type"})},l={render:()=>e.jsx(r,{disabled:!0})},p={render:()=>e.jsx(r,{options:[{value:"long",label:m,icon:e.jsx(s,{}),description:m},...c],initial:"long"})},d={render:()=>e.jsx(r,{holderId:"Form_Dialog_ClassName_Holder",options:c.map(({value:o,label:a})=>({id:`Form_Dialog_ClassName_${o}`,value:o,label:a}))})},I=["Default","Plain","Invalid","Disabled","LongText","OptionIds"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory />
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory options={pageTypes.map(({
    value,
    label
  }) => ({
    value,
    label
  }))} />
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory initial={null} error="Choose a page type" />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory disabled />
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory options={[{
    value: 'long',
    label: longText,
    icon: <PageTypeIcon />,
    description: longText
  }, ...pageTypes]} initial="long" />
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory holderId="Form_Dialog_ClassName_Holder" options={pageTypes.map(({
    value,
    label
  }) => ({
    id: \`Form_Dialog_ClassName_\${value}\`,
    value,
    label
  }))} />
}`,...d.parameters?.docs?.source}}};export{n as Default,l as Disabled,i as Invalid,p as LongText,d as OptionIds,t as Plain,I as __namedExportsOrder,G as default};
