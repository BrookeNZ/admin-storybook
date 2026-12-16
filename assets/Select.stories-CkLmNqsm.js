import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-DqrstsPW.js";import{S as u}from"./Stack-CsRQMg7M.js";import{S as y}from"./Select-BHaZkZBY.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./Text-DrCnfOFi.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";const re={title:"Select",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},S=[{value:"first",label:"First"},{value:"after-1",label:'After "About us"'},{value:"last",label:"Last"}],r=({initial:p="last",id:c="Form_Dialog_Place",label:b="Position",options:g=S,...h})=>{const[_,O]=m.useState(p);return e.jsx(y,{id:c,label:b,options:g,value:_,onChange:O,...h})},t={render:()=>e.jsx(r,{})},s={render:()=>e.jsx(r,{error:"Choose a position"})},n={render:()=>e.jsx(r,{disabled:!0})},o={render:()=>e.jsx(r,{readOnly:!0})},i={render:()=>e.jsxs(u,{spacing:4,children:[e.jsx(r,{id:"Form_Dialog_Editable",label:"Editable"}),e.jsx(r,{id:"Form_Dialog_ReadOnly",label:"Read-only",readOnly:!0}),e.jsx(r,{id:"Form_Dialog_Disabled",label:"Disabled",disabled:!0})]})},a={render:()=>e.jsxs(u,{spacing:4,children:[e.jsx(r,{id:"Form_Dialog_EmptyOption",label:"With an empty option",options:[{value:"",label:"Choose a position"},...S],initial:"",readOnly:!0}),e.jsx(r,{id:"Form_Dialog_NoOption",label:"Without one",initial:"",readOnly:!0})]})},l={render:()=>e.jsx(r,{size:3,readOnly:!0})},x=[{value:"",label:"Choose a region"},{label:"North Island",options:[{value:"auckland",label:"Auckland"},{value:"wellington",label:"Wellington"}]},{label:"South Island",options:[{value:"canterbury",label:"Canterbury"},{value:"otago",label:"Otago",disabled:!0}]}],D=()=>{const[p,c]=m.useState("wellington");return e.jsx(y,{id:"Form_Dialog_Region",label:"Region",options:x,value:p,onChange:c})},d={render:()=>e.jsx(D,{})},oe=["Default","Invalid","Disabled","ReadOnly","States","ReadOnlyNoValue","ReadOnlyListBox","Grouped"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <SelectStory />
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SelectStory error="Choose a position" />
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <SelectStory disabled />
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <SelectStory readOnly />
}`,...o.parameters?.docs?.source},description:{story:"A read-only select keeps only its chosen option enabled, so neither the keyboard nor the pointer changes it.",...o.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={4}>
      <SelectStory id="Form_Dialog_Editable" label="Editable" />
      <SelectStory id="Form_Dialog_ReadOnly" label="Read-only" readOnly />
      <SelectStory id="Form_Dialog_Disabled" label="Disabled" disabled />
    </Stack>
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={4}>
      <SelectStory id="Form_Dialog_EmptyOption" label="With an empty option" options={[{
      value: '',
      label: 'Choose a position'
    }, ...places]} initial="" readOnly />
      <SelectStory id="Form_Dialog_NoOption" label="Without one" initial="" readOnly />
    </Stack>
}`,...a.parameters?.docs?.source},description:{story:"A read-only select with no value shows its empty option, or nothing when it has none.",...a.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <SelectStory size={3} readOnly />
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <GroupedStory />
}`,...d.parameters?.docs?.source}}};export{t as Default,n as Disabled,d as Grouped,s as Invalid,o as ReadOnly,l as ReadOnlyListBox,a as ReadOnlyNoValue,i as States,oe as __namedExportsOrder,re as default};
