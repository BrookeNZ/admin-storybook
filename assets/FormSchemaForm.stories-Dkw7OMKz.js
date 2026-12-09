import{j as n}from"./jsx-runtime-u17CrQMm.js";import{r as h}from"./iframe-Bp4XEeWu.js";import{w as g,F as d,u}from"./chrome-DICmXh2a.js";import{s as c}from"./settingsForm.fixtures-BIRbIGHh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-COqgY-Gd.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./linkContext-CBN41KYV.js";import"./LiteralField-DxpTwfu4.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./Literal-a5JiZNyY.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./actionIcons-Dew1qfUw.js";import"./icons-DOjFVvtC.js";import"./Button-DHgBO9qn.js";import"./ButtonBase-DJJsj7qL.js";import"./IconLabel-gM4A6eQb.js";import"./Link-DRNzcX72.js";import"./Tag-_NvjgZSh.js";import"./IconButton-VbyQpYoj.js";import"./TabStrip-BOIRvcyk.js";import"./CollapseButton-DBusgxzq.js";import"./fieldProps-COVwCESZ.js";import"./useLoadingDelay-BAc2eSFh.js";import"./StatusMessage-SUqGTP7c.js";import"./Spinner-CJB11uVB.js";import"./Alert-D6TrOvPT.js";import"./statusLabel-B2EFyunL.js";import"./Group-jc-b7eH1.js";import"./Popover-atSrjHpU.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Toolbar-W8e0vWoF.js";import"./SessionEndedMessage-C7lM0WVx.js";import"./Stack-O704Rvb4.js";import"./Skeleton-B903cVsJ.js";import"./Dialog-CPn6-T8s.js";import"./HtmlReadonlyField-Dzj5QUnu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./ChromeFormAction-ITbCyC7r.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-BC50p06p.js";import"./MoneyField-DyS-xPo-.js";import"./plainControl-CP5nF_3K.js";import"./UnsavedChangesIndicator-DErFRM8u.js";import"./TabItem-Ym3CGwx-.js";import"./Textarea-gZx1Lwxu.js";import"./TextInput-BSTOLBcP.js";import"./HiddenField-DsFGxXeX.js";import"./DateField-km5wBQ2_.js";import"./TimeField-CpXiD1aL.js";import"./DatetimeField-CdW9kOsG.js";import"./CheckboxField-DgN0CIbQ.js";import"./Checkbox-DsoKok2e.js";import"./SingleSelectField-DliVjZON.js";import"./Select-2T9y2H9N.js";import"./OptionsetField-9uKG9UpH.js";import"./RadioGroup-CYw8r4I-.js";import"./CheckboxSetField-D2aiYqSS.js";import"./CheckboxGroup-D6Ls22HG.js";import"./PermissionCheckboxSetField-BzvZn6qX.js";import"./ListboxField-gQzFQE24.js";import"./Combobox-gylq5Cqd.js";import"./ReadonlyField-DA5FiWLl.js";import"./LookupField-BsnQ0rCm.js";import"./HeaderField-CfsT6gMZ.js";import"./Heading-_e2-laoS.js";import"./LabelField-eY2g7Pew.js";import"./StandaloneLabel-B2ykM7qY.js";import"./CompositeField-BAU0H6LH.js";import"./FieldGroup-DWB09_UD.js";import"./ToggleCompositeField-DPCMCRy_.js";import"./Disclosure-BXkRGiD4.js";import"./Tabs-Vzt4phQM.js";import"./MenuField-sXKuOzZT.js";import"./DataTable-DqLCJzoh.js";import"./Pagination-DawQ4uuq.js";import"./Toast-CRQ0cOaa.js";const s=(r,e)=>({name:r,id:`Form_EditForm_${r}`,type:"text",schemaType:"String",component:null,holderId:`Form_EditForm_${r}_Holder`,title:r,readOnly:!1,disabled:!1,validation:[],data:[],...e}),m="admin/acme/schema/EditForm",F={id:m,schema:{name:"EditForm",id:"Form_EditForm",action:"admin/acme/EditForm/",method:"POST",attributes:{id:"Form_EditForm"},fields:[s("Options",{component:"PopoverField",schemaType:"Structural",title:"Options",children:[s("Code",{component:"Acme\\Forms\\CodeField",title:"Code",description:"Up to five characters"})]})],actions:[s("action_save",{type:"submit",schemaType:null,component:"FormAction",title:"Save",primary:!0})]},state:{id:"Form_EditForm",fields:[{name:"Code",id:"Form_EditForm_Code",value:"Too long",message:null,data:[]}],messages:[]}},p="admin/settings/schema/EditForm",Wr={title:"Chrome/FormSchemaForm",component:d,decorators:[g],parameters:{layout:"fullscreen",chrome:{path:"/settings",responses:{[p]:{body:c,delay:1/0}}},docs:{description:{component:"A FormSchema form while its schema first loads. A page form draws placeholder fields and an action bar in its own shape; a headless form, in a dialog or a block row, draws only a status line. Either says it is loading once the wait passes 300 ms."}}},args:{schemaUrl:p}},i={},o={name:"Loading, answered after 2 s",parameters:{chrome:{path:"/settings",responses:{[p]:{body:c,delay:2e3}}}}},a={name:"Loading, headless",args:{headless:!0,inset:!0}},f=r=>{const e=u();return h.useEffect(()=>e.components.register("Acme\\Forms\\CodeField",e.components.get("TextField"),{validate:l=>String(l??"").length>5?"Five characters at most.":null}),[e]),n.jsx(d,{...r})},t={name:"Field validator, in a closed popover",args:{schemaUrl:m},parameters:{chrome:{path:"/acme",responses:{[m]:{body:F}}}},render:r=>n.jsx(f,{...r})},Xr=["Loading","LoadingThenLoaded","LoadingHeadless","FieldValidator"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Loading, answered after 2 s',
  parameters: {
    chrome: {
      path: '/settings',
      responses: {
        [schemaUrl]: {
          body: settingsEditForm,
          delay: 2000
        }
      }
    }
  }
}`,...o.parameters?.docs?.source},description:{story:"The Settings form arrives after two seconds and replaces the placeholder.",...o.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Loading, headless',
  args: {
    headless: true,
    inset: true
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Field validator, in a closed popover',
  args: {
    schemaUrl: validatedSchemaUrl
  },
  parameters: {
    chrome: {
      path: '/acme',
      responses: {
        [validatedSchemaUrl]: {
          body: validatedEditForm
        }
      }
    }
  },
  render: args => <ValidatedForm {...args} />
}`,...t.parameters?.docs?.source},description:{story:`A field registered with a validator, in a closed popover. Save refuses the stored value without a post: the popover
opens, and the field takes focus with the message under it.`,...t.parameters?.docs?.description}}};export{t as FieldValidator,i as Loading,a as LoadingHeadless,o as LoadingThenLoaded,Xr as __namedExportsOrder,Wr as default};
