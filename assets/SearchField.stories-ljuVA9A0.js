import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as g}from"./iframe-DttwC-UU.js";import{F as S}from"./FieldHolder-rZWvDZX7.js";import{S as l}from"./SearchField-D-q73R60.js";import"./preload-helper-PPVm8Dsz.js";import"./ErrorText-Df6ODFER.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-DAHDVJin.js";import"./FieldHolderParts-DNxcW067.js";import"./Heading-33s2IbqJ.js";import"./i18n-gcXbswCU.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./AnchoredLayer-Q7oerUGa.js";import"./useMergedRef-CPIhMyKO.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";const{fn:i}=__STORYBOOK_MODULE_TEST__,G={title:"SearchField",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"The list view draws its search only as a toolbar icon; the open box is the field control."}}},args:{id:"Form_Ships_search","aria-label":"Search bamboos",placeholder:"Search bamboos",value:"",onChange:i(),onSearch:i(),onClear:i()}},c=({value:e,onChange:d,...m})=>{const[u,h]=g.useState(e);return t.jsx(l,{...m,value:u,onChange:n=>{d(n),h(n)}})},p=e=>t.jsx(c,{...e}),r={render:p},a={render:p,args:{value:"Silverstripe"}},o={render:p,args:{value:"Silverstripe",disabled:!0}},s={args:{id:"pages-search-input","aria-label":void 0,placeholder:void 0},render:e=>t.jsx(S,{id:"pages-search-input",label:"Search pages",labelFor:"pages-search-input",children:t.jsx(c,{...e})})},I=["Empty","WithText","Disabled","WithVisibleLabel"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render,
  args: {
    value: 'Silverstripe'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render,
  args: {
    value: 'Silverstripe',
    disabled: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'pages-search-input',
    'aria-label': undefined,
    placeholder: undefined
  },
  render: args => <FieldHolder id="pages-search-input" label="Search pages" labelFor="pages-search-input">
      <ControlledSearchField {...args} />
    </FieldHolder>
}`,...s.parameters?.docs?.source}}};export{o as Disabled,r as Empty,a as WithText,s as WithVisibleLabel,I as __namedExportsOrder,G as default};
