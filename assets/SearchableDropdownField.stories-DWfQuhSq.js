import{j as v}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-Bp4XEeWu.js";import{w as S,u as D}from"./chrome-DICmXh2a.js";import{c as F}from"./SearchableDropdownField-JWpfUQYa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-COqgY-Gd.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./linkContext-CBN41KYV.js";import"./LiteralField-DxpTwfu4.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./Literal-a5JiZNyY.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./actionIcons-Dew1qfUw.js";import"./icons-DOjFVvtC.js";import"./Button-DHgBO9qn.js";import"./ButtonBase-DJJsj7qL.js";import"./IconLabel-gM4A6eQb.js";import"./Link-DRNzcX72.js";import"./Tag-_NvjgZSh.js";import"./IconButton-VbyQpYoj.js";import"./TabStrip-BOIRvcyk.js";import"./CollapseButton-DBusgxzq.js";import"./fieldProps-COVwCESZ.js";import"./useLoadingDelay-BAc2eSFh.js";import"./StatusMessage-SUqGTP7c.js";import"./Spinner-CJB11uVB.js";import"./Alert-D6TrOvPT.js";import"./statusLabel-B2EFyunL.js";import"./Group-jc-b7eH1.js";import"./Popover-atSrjHpU.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Toolbar-W8e0vWoF.js";import"./SessionEndedMessage-C7lM0WVx.js";import"./Stack-O704Rvb4.js";import"./Skeleton-B903cVsJ.js";import"./Dialog-CPn6-T8s.js";import"./HtmlReadonlyField-Dzj5QUnu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./ChromeFormAction-ITbCyC7r.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-BC50p06p.js";import"./MoneyField-DyS-xPo-.js";import"./plainControl-CP5nF_3K.js";import"./UnsavedChangesIndicator-DErFRM8u.js";import"./TabItem-Ym3CGwx-.js";import"./Textarea-gZx1Lwxu.js";import"./TextInput-BSTOLBcP.js";import"./HiddenField-DsFGxXeX.js";import"./DateField-km5wBQ2_.js";import"./TimeField-CpXiD1aL.js";import"./DatetimeField-CdW9kOsG.js";import"./CheckboxField-DgN0CIbQ.js";import"./Checkbox-DsoKok2e.js";import"./SingleSelectField-DliVjZON.js";import"./Select-2T9y2H9N.js";import"./OptionsetField-9uKG9UpH.js";import"./RadioGroup-CYw8r4I-.js";import"./CheckboxSetField-D2aiYqSS.js";import"./CheckboxGroup-D6Ls22HG.js";import"./PermissionCheckboxSetField-BzvZn6qX.js";import"./ListboxField-gQzFQE24.js";import"./Combobox-gylq5Cqd.js";import"./ReadonlyField-DA5FiWLl.js";import"./LookupField-BsnQ0rCm.js";import"./HeaderField-CfsT6gMZ.js";import"./Heading-_e2-laoS.js";import"./LabelField-eY2g7Pew.js";import"./StandaloneLabel-B2ykM7qY.js";import"./CompositeField-BAU0H6LH.js";import"./FieldGroup-DWB09_UD.js";import"./ToggleCompositeField-DPCMCRy_.js";import"./Disclosure-BXkRGiD4.js";import"./Tabs-Vzt4phQM.js";import"./MenuField-sXKuOzZT.js";import"./DataTable-DqLCJzoh.js";import"./Pagination-DawQ4uuq.js";import"./Toast-CRQ0cOaa.js";import"./fieldHolder-eYE1B4wO.js";const e=[{value:1,label:"Home"},{value:2,label:"About us"},{value:3,label:"Our team"},{value:4,label:"Contact"},{value:5,label:"News"}],o="admin/pages/edit/EditForm/1/field/ParentID/search",w={[o]:{body:[]},[`${o}?term=o`]:{body:e.filter(r=>/o/i.test(r.label))},[`${o}?term=ou`]:{body:e.filter(r=>/ou/i.test(r.label))},[`${o}?term=our`]:{body:[e[2]]},[`${o}?term=ne`]:{body:[e[4]]}};function t(r={}){return{id:"Form_EditForm_ParentID",name:"ParentID",key:"ParentID",type:"text",schemaType:"SingleSelect",component:"SearchableDropdownField",title:"Parent page",description:null,readOnly:!1,disabled:!1,value:null,message:null,data:{},source:[],children:[],clearable:!0,lazyLoad:!1,multi:!1,optionUrl:o,placeholder:"Select a page",searchable:!0,...r}}const P=({field:r,value:h,error:f})=>{const c=D(),g=u.useMemo(()=>F(c),[c]),[b,y]=u.useState(h);return v.jsx(g,{field:r,value:b,onChange:y,onBlur:()=>{},error:f,submitting:!1,renderFields:()=>null,autofill:()=>{}})},ar={title:"Modules/Fields/SearchableDropdownField",component:P,tags:["autodocs"],decorators:[S],parameters:{chrome:{path:"/pages/edit/show/1",module:"silverstripe-admin-fields",responses:w},docs:{description:{component:"The admin's SearchableDropdownField and SearchableMultiDropdownField, drawn with the patterns Combobox: a filtered list of the field's options, or with `lazyLoad` the matches the field's search action returns for the typed text after a pause. The value is the chosen option, or the chosen options for a multi field."}}},args:{field:t({options:e}),value:null}},s={},i={args:{value:e[1]}},p={args:{field:t({options:e,multi:!0,placeholder:"Select pages"}),value:[e[0],e[3]]}},a={args:{field:t({lazyLoad:!0,placeholder:"Type to search"})}},l={args:{field:t({options:e,clearable:!1}),value:e[0]}},m={args:{field:t({options:e,disabled:!0}),value:e[2]}},n={args:{field:t({options:e,readOnly:!0}),value:e[2]}},d={args:{error:"Please choose a parent page"}},sr=["Default","WithValue","Multi","LazyLoad","NotClearable","Disabled","ReadOnly","WithError"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: pages[1]
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    field: field({
      options: pages,
      multi: true,
      placeholder: 'Select pages'
    } as Partial<Field>),
    value: [pages[0], pages[3]]
  }
}`,...p.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    field: field({
      lazyLoad: true,
      placeholder: 'Type to search'
    })
  }
}`,...a.parameters?.docs?.source},description:{story:`Type "ou" or "ne" to see the search action's matches.`,...a.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    field: field({
      options: pages,
      clearable: false
    } as Partial<Field>),
    value: pages[0]
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    field: field({
      options: pages,
      disabled: true
    } as Partial<Field>),
    value: pages[2]
  }
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    field: field({
      options: pages,
      readOnly: true
    } as Partial<Field>),
    value: pages[2]
  }
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Please choose a parent page'
  }
}`,...d.parameters?.docs?.source}}};export{s as Default,m as Disabled,a as LazyLoad,p as Multi,l as NotClearable,n as ReadOnly,d as WithError,i as WithValue,sr as __namedExportsOrder,ar as default};
