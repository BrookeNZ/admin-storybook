import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-Bp4XEeWu.js";import{C as d}from"./CheckboxGroup-D6Ls22HG.js";import"./preload-helper-PPVm8Dsz.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./describedBy-C2HmAjFO.js";const k={title:"CheckboxGroup",tags:["autodocs"],parameters:{docs:{description:{component:"A multiple choice that renders a checkbox for each option. The value is the list of chosen values."}}}},m=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],a=({initial:n=[1,3],options:i=m,...p})=>{const[c,l]=u.useState(n);return e.jsx(d,{id:"Form_Dialog_Groups",holderId:"Form_Dialog_Groups_Holder",label:"Groups",options:i,value:c,onChange:l,...p})},r={render:()=>e.jsx(a,{description:"Members of these groups can edit the page"})},o={render:()=>e.jsx(a,{initial:[],error:"Choose at least one group"})},s={render:()=>e.jsx(a,{readOnly:!0})},t={render:()=>e.jsx(a,{options:[{value:1,label:"Administrators",description:"Members of this group can change every setting"},{value:2,label:"Content authors",description:"Members of this group can edit pages and files"},{value:3,label:"Editors"}]})},j=["Default","Invalid","ReadOnly","OptionDescriptions"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory description="Members of these groups can edit the page" />
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory initial={[]} error="Choose at least one group" />
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory readOnly />
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory options={[{
    value: 1,
    label: 'Administrators',
    description: 'Members of this group can change every setting'
  }, {
    value: 2,
    label: 'Content authors',
    description: 'Members of this group can edit pages and files'
  }, {
    value: 3,
    label: 'Editors'
  }]} />
}`,...t.parameters?.docs?.source}}};export{r as Default,o as Invalid,t as OptionDescriptions,s as ReadOnly,j as __namedExportsOrder,k as default};
