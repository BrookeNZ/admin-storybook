import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as j}from"./iframe-C8qGOQkb.js";import{F as f,a as G}from"./FieldHolderParts-CfmF0tuF.js";import{R as F}from"./RadioGroup-BS35M0pe.js";import{e as n}from"./icons-97YzuFHW.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./iconSizeContext-DpSjd_9g.js";import"./classNames-CN4lTu6a.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./ChoiceGroup-Dzi9hc-s.js";import"./ErrorText-Bh-bebGL.js";import"./Text-DrCnfOFi.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-CzAeXezt.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./describedBy-C2HmAjFO.js";import"./Icon-bMO0nthz.js";const te={title:"RadioGroup",tags:["autodocs"],parameters:{docs:{description:{component:"A plain control that a field renders, in a form, a dialog or a panel."}}}},S="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",y=[{value:"Page",label:"Page",icon:e.jsx(n,{}),description:"A plain page of content"},{value:"BlogPage",label:"Blog",icon:e.jsx(n,{}),description:"A page that lists its blog posts"},{value:"RedirectorPage",label:"Redirector page",icon:e.jsx(n,{}),description:"Sends visitors to another page or address"},{value:"VirtualPage",label:"Virtual page",icon:e.jsx(n,{}),disabled:!0}],r=({initial:a="Page",options:o=y,...s})=>{const[t,i]=j.useState(a);return e.jsx(F,{id:"Form_Dialog_ClassName",name:"ClassName",label:"Page type",options:o,value:t,onChange:i,...s})},l={render:()=>e.jsx(r,{})},d={render:()=>e.jsx(r,{options:y.map(({value:a,label:o})=>({value:a,label:o}))})},p={render:()=>e.jsx(r,{initial:null,error:"Choose a page type"})},c={render:()=>e.jsx(r,{variant:"cards"})},m={render:()=>e.jsx(r,{variant:"cards",initial:null,error:"Choose a page type"})},u={render:()=>e.jsx(r,{disabled:!0})},g={render:()=>e.jsx(r,{options:[{value:"long",label:S,icon:e.jsx(n,{}),description:S},...y],initial:"long"})},h={render:()=>e.jsx(r,{holderId:"Form_Dialog_ClassName_Holder",options:y.map(({value:a,label:o})=>({id:`Form_Dialog_ClassName_${a}`,value:a,label:o}))})},x={render:()=>e.jsx(r,{labelTip:{content:"The page type sets the fields the page has."}})},C=[{value:"#005a9c",label:"Blue"},{value:"#1b7a3d",label:"Green"},{value:"#b3261e",label:"Red"}],R=({initial:a="#005a9c",required:o,error:s})=>{const[t,i]=j.useState(a),T=C.some(_=>_.value===t)?t:null;return e.jsx(F,{id:"Form_EditForm_Colour",holderId:"Form_EditForm_Colour_Holder",name:"Colour_preset",label:"Colour",description:"Pick a colour, or enter any colour as a hex value",options:C,value:T,onChange:i,required:o,error:s,after:e.jsxs(e.Fragment,{children:[e.jsx(f,{as:"label",htmlFor:"Form_EditForm_Colour",children:"Other value"}),e.jsx(G,{id:"Form_EditForm_Colour",value:t,"aria-invalid":s?!0:void 0,"aria-describedby":s?"Form_EditForm_Colour_message":void 0,onChange:_=>i(_.target.value)})]})})},v={render:()=>e.jsx(R,{})},b={render:()=>e.jsx(R,{initial:"#12",required:!0,error:"Enter a colour as # and six hexadecimal digits"})},ne=["Default","Plain","Invalid","Cards","CardsInvalid","Disabled","LongText","OptionIds","WithLabelTip","OtherValue","OtherValueInvalid"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory />
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory options={pageTypes.map(({
    value,
    label
  }) => ({
    value,
    label
  }))} />
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory initial={null} error="Choose a page type" />
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory variant="cards" />
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory variant="cards" initial={null} error="Choose a page type" />
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory disabled />
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory options={[{
    value: 'long',
    label: longText,
    icon: <PageTypeIcon />,
    description: longText
  }, ...pageTypes]} initial="long" />
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory holderId="Form_Dialog_ClassName_Holder" options={pageTypes.map(({
    value,
    label
  }) => ({
    id: \`Form_Dialog_ClassName_\${value}\`,
    value,
    label
  }))} />
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroupStory labelTip={{
    content: 'The page type sets the fields the page has.'
  }} />
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <OtherValueStory />
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <OtherValueStory initial="#12" required error="Enter a colour as # and six hexadecimal digits" />
}`,...b.parameters?.docs?.source}}};export{c as Cards,m as CardsInvalid,l as Default,u as Disabled,p as Invalid,g as LongText,h as OptionIds,v as OtherValue,b as OtherValueInvalid,d as Plain,x as WithLabelTip,ne as __namedExportsOrder,te as default};
