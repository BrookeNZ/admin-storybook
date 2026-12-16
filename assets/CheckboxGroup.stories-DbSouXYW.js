import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-DqrstsPW.js";import{F as g,a as b}from"./FieldHolderParts-BcMHbRsv.js";import{C as f}from"./CheckboxGroup-DFMDKOn2.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./iconSizeContext-DGmnkSTz.js";import"./classNames-CN4lTu6a.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./ChoiceGroup-5Jpcq3BG.js";import"./ErrorText-DNvNbdv_.js";import"./Text-DrCnfOFi.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./describedBy-C2HmAjFO.js";const X={title:"CheckboxGroup",tags:["autodocs"],parameters:{docs:{description:{component:"A multiple choice that renders a checkbox for each option. The value is the list of chosen values."}}}},v=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],r=({initial:c=[1,3],options:l=v,...d})=>{const[m,h]=u.useState(c);return e.jsx(f,{id:"Form_Dialog_Groups",holderId:"Form_Dialog_Groups_Holder",label:"Groups",options:l,value:m,onChange:h,...d})},o={render:()=>e.jsx(r,{description:"Members of these groups can edit the page"})},t={render:()=>e.jsx(r,{initial:[],error:"Choose at least one group"})},s={render:()=>e.jsx(r,{readOnly:!0})},a={render:()=>e.jsx(r,{options:[{value:1,label:"Administrators",description:"Members of this group can change every setting"},{value:2,label:"Content authors",description:"Members of this group can edit pages and files"},{value:3,label:"Editors"}]})},n={render:()=>e.jsx(r,{variant:"cards",options:[{value:1,label:"Administrators",description:"Members of this group can change every setting"},{value:2,label:"Content authors",description:"Members of this group can edit pages and files"},{value:3,label:"Editors"},{value:4,label:"Reviewers",description:"Members of this group can comment on drafts",disabled:!0}]})},i={render:()=>e.jsx(r,{labelTip:{content:"Members of a chosen group can edit the page.",importance:"high"}})},x=()=>{const[c,l]=u.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(g,{as:"label",htmlFor:"Form_Dialog_Groups_Other",children:"Other group"}),e.jsx(b,{id:"Form_Dialog_Groups_Other",value:c,onChange:d=>l(d.target.value)})]})},p={render:()=>e.jsx(r,{description:"Members of these groups can edit the page",after:e.jsx(x,{})})},Y=["Default","Invalid","ReadOnly","OptionDescriptions","Cards","WithLabelTip","WithAfter"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory description="Members of these groups can edit the page" />
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory initial={[]} error="Choose at least one group" />
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory readOnly />
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory variant="cards" options={[{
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
  }, {
    value: 4,
    label: 'Reviewers',
    description: 'Members of this group can comment on drafts',
    disabled: true
  }]} />
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory labelTip={{
    content: 'Members of a chosen group can edit the page.',
    importance: 'high'
  }} />
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <CheckboxGroupStory description="Members of these groups can edit the page" after={<OtherGroupInput />} />
}`,...p.parameters?.docs?.source}}};export{n as Cards,o as Default,t as Invalid,a as OptionDescriptions,s as ReadOnly,p as WithAfter,i as WithLabelTip,Y as __namedExportsOrder,X as default};
