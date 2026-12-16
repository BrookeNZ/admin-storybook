import{j as a}from"./jsx-runtime-u17CrQMm.js";import{F as i}from"./fieldStory-CJZNXEIv.js";import{L as s}from"./ListboxField-C5fiCWOZ.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BCYR6jHJ.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-jW3hxIia.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-DOYmpj5P.js";import"./Combobox-BN6amHJm.js";import"./StatusMessage-DaBFm7mM.js";import"./focusable-A9QzpVbx.js";import"./Tag-C7ayMYPO.js";const{expect:p}=__STORYBOOK_MODULE_TEST__,W={title:"Chrome/Fields/ListboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `ListboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:t=>a.jsx(i,{component:s,...t})},o=[{value:1,label:"Administrators"},{value:2,label:"Content authors"},{value:3,label:"Editors"},{value:4,label:"Reviewers",disabled:!0}],r={args:{name:"DirectGroups",title:"Groups",source:o,value:[1,3],attributes:{"data-placeholder":"Add group"}}},e={args:{name:"DirectGroups",title:"Groups",source:o,value:[],attributes:{"data-placeholder":"Add group"},validation:{required:!0}},play:async({canvas:t})=>{await p(t.getByRole("combobox")).toBeRequired()}},X=["Default","Required"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'DirectGroups',
    title: 'Groups',
    source: groups,
    value: [1, 3],
    attributes: {
      'data-placeholder': 'Add group'
    }
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'DirectGroups',
    title: 'Groups',
    source: groups,
    value: [],
    attributes: {
      'data-placeholder': 'Add group'
    },
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('combobox')).toBeRequired();
  }
}`,...e.parameters?.docs?.source}}};export{r as Default,e as Required,X as __namedExportsOrder,W as default};
