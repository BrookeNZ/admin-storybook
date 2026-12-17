import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-DttwC-UU.js";import{F as g,a as b}from"./FieldHolderParts-DNxcW067.js";import{C as f}from"./CheckboxGroup-Bu1Llt-O.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-DAHDVJin.js";import"./iconSizeContext-BuR99xQB.js";import"./classNames-CN4lTu6a.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./ChoiceGroup-Dj94VaGU.js";import"./ErrorText-Df6ODFER.js";import"./Text-DrCnfOFi.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-D-q73R60.js";import"./useMergedRef-CPIhMyKO.js";import"./AnchoredLayer-Q7oerUGa.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./describedBy-C2HmAjFO.js";const X={title:"CheckboxGroup",tags:["autodocs"],parameters:{docs:{description:{component:"A multiple choice that renders a checkbox for each option. The value is the list of chosen values."}}}},v=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],r=({initial:c=[1,3],options:l=v,...d})=>{const[m,h]=u.useState(c);return e.jsx(f,{id:"Form_Dialog_Groups",holderId:"Form_Dialog_Groups_Holder",label:"Groups",options:l,value:m,onChange:h,...d})},o={render:()=>e.jsx(r,{description:"Members of these groups can edit the page"})},t={render:()=>e.jsx(r,{initial:[],error:"Choose at least one group"})},s={render:()=>e.jsx(r,{readOnly:!0})},a={render:()=>e.jsx(r,{options:[{value:1,label:"Administrators",description:"Members of this group can change every setting"},{value:2,label:"Content authors",description:"Members of this group can edit pages and files"},{value:3,label:"Editors"}]})},n={render:()=>e.jsx(r,{variant:"cards",options:[{value:1,label:"Administrators",description:"Members of this group can change every setting"},{value:2,label:"Content authors",description:"Members of this group can edit pages and files"},{value:3,label:"Editors"},{value:4,label:"Reviewers",description:"Members of this group can comment on drafts",disabled:!0}]})},i={render:()=>e.jsx(r,{labelTip:{content:"Members of a chosen group can edit the page.",importance:"high"}})},x=()=>{const[c,l]=u.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(g,{as:"label",htmlFor:"Form_Dialog_Groups_Other",children:"Other group"}),e.jsx(b,{id:"Form_Dialog_Groups_Other",value:c,onChange:d=>l(d.target.value)})]})},p={render:()=>e.jsx(r,{description:"Members of these groups can edit the page",after:e.jsx(x,{})})},Y=["Default","Invalid","ReadOnly","OptionDescriptions","Cards","WithLabelTip","WithAfter"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
