import{j as p}from"./jsx-runtime-u17CrQMm.js";import{F as d}from"./fieldStory-B4-dOvyO.js";import{C as u}from"./ChromeFormAction-BRMETlf8.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-DYnJav9I.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-DXrhbx71.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-qQUueTPz.js";import"./actionIcons-Dryi3mvj.js";const Z={title:"Chrome/Fields/FormAction",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FormAction` adapter, `ChromeFormAction`, rendered from a `FormField` built from the story args. It renders a submit Button, primary when the field sets `primary` and secondary otherwise, and in the danger tone for a destructive action."}}},args:{name:"action_save",title:"Save",disabled:!1,primary:!1,submitting:!1}},r=c=>p.jsx(d,{component:u,...c}),e={render:r},t={args:{icon:"save"},render:r},o={args:{name:"action_publish",title:"Publish",primary:!0,icon:"rocket"},render:r},a={args:{title:"Saved",icon:"tick",stateAction:"Save"},render:r},i={args:{disabled:!0},render:r},s={args:{name:"action_publish",title:"Publish",primary:!0,icon:"rocket",submitting:!0},render:r},n={args:{name:"action_archive",title:"Archive"},render:r},m={args:{name:"action_doSaveAndReturn",title:"Save and return to the list of every page in this section",primary:!0},render:r},$=["Default","WithIcon","Primary","Saved","Disabled","Submitting","Destructive","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
