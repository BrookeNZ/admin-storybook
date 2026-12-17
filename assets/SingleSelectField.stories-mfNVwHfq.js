import{j as g}from"./jsx-runtime-u17CrQMm.js";import{F as d}from"./fieldStory-DEnOgTqR.js";import{S as y}from"./SingleSelectField-CZuiaf_k.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BYoTlm-X.js";import"./fieldProps-DyLbL8hW.js";import"./Textarea-CdW-swxJ.js";import"./FieldHolder-rZWvDZX7.js";import"./ErrorText-Df6ODFER.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-DAHDVJin.js";import"./FieldHolderParts-DNxcW067.js";import"./Heading-33s2IbqJ.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-D-q73R60.js";import"./useMergedRef-CPIhMyKO.js";import"./AnchoredLayer-Q7oerUGa.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-1I2xxCMA.js";import"./Select-Dws_TreI.js";const{expect:u}=__STORYBOOK_MODULE_TEST__,te={title:"Chrome/Fields/SingleSelectField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `SingleSelectField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:a=>g.jsx(d,{component:y,...a})},c="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",e=[{value:"Page",label:"Page"},{value:"BlogPage",label:"Blog"},{value:"RedirectorPage",label:"Redirector page"},{value:"VirtualPage",label:"Virtual page",disabled:!0}],r={args:{name:"ClassName",title:"Page type",source:e,value:"Page"}},s={args:{name:"ClassName",title:"Page type",source:e,value:"",emptyOption:"Choose a page type"}},n={args:{name:"ClassName",title:"Page type",source:e,value:"",emptyOption:"Choose a page type",error:"Choose a page type"}},p={args:{name:"ClassName",title:"Page type",source:e,value:"Page",disabled:!0}},t={args:{name:"ClassName",title:"Page type",source:e,value:"Page",readOnly:!0},play:async({canvas:a})=>{await u(a.getByRole("combobox")).toHaveAttribute("aria-readonly","true")}},l={args:{name:"ClassName",title:"Page type",source:e,value:"",emptyOption:"Choose a page type",readOnly:!0}},i={args:{name:"ClassName",title:c,source:[{value:"long",label:c},...e],value:"long",description:c}},m={args:{name:"ClassName",title:"Page type",source:e,value:"",emptyOption:"Choose a page type",validation:{required:!0}},play:async({canvas:a})=>{await u(a.getByRole("combobox")).toBeRequired()}},v=[{value:"North Island",label:"North Island",options:[{value:"auckland",title:"Auckland"},{value:"wellington",title:"Wellington"}]},{value:"South Island",label:"South Island",options:[{value:"canterbury",title:"Canterbury"},{value:"otago",title:"Otago",disabled:!0}]}],o={args:{name:"Region",title:"Region",source:v,value:"wellington",emptyOption:"Choose a region"}},oe=["Default","EmptyOption","Invalid","Disabled","ReadOnly","ReadOnlyNoValue","LongText","Required","Grouped"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: 'Page'
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: '',
    emptyOption: 'Choose a page type'
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: '',
    emptyOption: 'Choose a page type',
    error: 'Choose a page type'
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: 'Page',
    disabled: true
  }
}`,...p.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: 'Page',
    readOnly: true
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('combobox')).toHaveAttribute('aria-readonly', 'true');
  }
}`,...t.parameters?.docs?.source},description:{story:"A read-only select locks its options to the chosen one, so the form stays unchanged.",...t.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: '',
    emptyOption: 'Choose a page type',
    readOnly: true
  }
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: longText,
    source: [{
      value: 'long',
      label: longText
    }, ...pageTypes],
    value: 'long',
    description: longText
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ClassName',
    title: 'Page type',
    source: pageTypes,
    value: '',
    emptyOption: 'Choose a page type',
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('combobox')).toBeRequired();
  }
}`,...m.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Region',
    title: 'Region',
    source: regions,
    value: 'wellington',
    emptyOption: 'Choose a region'
  }
}`,...o.parameters?.docs?.source},description:{story:"The framework's GroupedDropdownField, whose groups the admin sends as source entries with `options`.",...o.parameters?.docs?.description}}};export{r as Default,p as Disabled,s as EmptyOption,o as Grouped,n as Invalid,i as LongText,t as ReadOnly,l as ReadOnlyNoValue,m as Required,oe as __namedExportsOrder,te as default};
