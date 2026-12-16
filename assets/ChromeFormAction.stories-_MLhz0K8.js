import{j as p}from"./jsx-runtime-u17CrQMm.js";import{F as d}from"./fieldStory-MoWibY8y.js";import{C as u}from"./ChromeFormAction-D4sqyjQf.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-D3CmIUXK.js";import"./fieldProps-Dd8k7295.js";import"./Textarea-Cj53E3vu.js";import"./FieldHolder-DhywJHfc.js";import"./ErrorText-Bh-bebGL.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./iconSizeContext-DpSjd_9g.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-CzAeXezt.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-3rq6K-Sz.js";import"./actionIcons-uNAdk7li.js";const Z={title:"Chrome/Fields/FormAction",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FormAction` adapter, `ChromeFormAction`, rendered from a `FormField` built from the story args. It renders a submit Button, primary when the field sets `primary` and secondary otherwise, and in the danger tone for a destructive action."}}},args:{name:"action_save",title:"Save",disabled:!1,primary:!1,submitting:!1}},r=c=>p.jsx(d,{component:u,...c}),e={render:r},t={args:{icon:"save"},render:r},o={args:{name:"action_publish",title:"Publish",primary:!0,icon:"rocket"},render:r},a={args:{title:"Saved",icon:"tick",stateAction:"Save"},render:r},i={args:{disabled:!0},render:r},s={args:{name:"action_publish",title:"Publish",primary:!0,icon:"rocket",submitting:!0},render:r},n={args:{name:"action_archive",title:"Archive"},render:r},m={args:{name:"action_doSaveAndReturn",title:"Save and return to the list of every page in this section",primary:!0},render:r},$=["Default","WithIcon","Primary","Saved","Disabled","Submitting","Destructive","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    icon: 'save'
  },
  render
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_publish',
    title: 'Publish',
    primary: true,
    icon: 'rocket'
  },
  render
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Saved',
    icon: 'tick',
    stateAction: 'Save'
  },
  render
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_publish',
    title: 'Publish',
    primary: true,
    icon: 'rocket',
    submitting: true
  },
  render
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_archive',
    title: 'Archive'
  },
  render
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_doSaveAndReturn',
    title: 'Save and return to the list of every page in this section',
    primary: true
  },
  render
}`,...m.parameters?.docs?.source}}};export{e as Default,n as Destructive,i as Disabled,m as LongText,o as Primary,a as Saved,s as Submitting,t as WithIcon,$ as __namedExportsOrder,Z as default};
