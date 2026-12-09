import{j as T}from"./jsx-runtime-u17CrQMm.js";import{r as w}from"./iframe-Bp4XEeWu.js";import{w as _,a as h,u as A}from"./chrome-DICmXh2a.js";import{c as E}from"./LinkField-B6eOT_ht.js";import"./preload-helper-PPVm8Dsz.js";import"./index-COqgY-Gd.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./linkContext-CBN41KYV.js";import"./LiteralField-DxpTwfu4.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./Literal-a5JiZNyY.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./actionIcons-Dew1qfUw.js";import"./icons-DOjFVvtC.js";import"./Button-DHgBO9qn.js";import"./ButtonBase-DJJsj7qL.js";import"./IconLabel-gM4A6eQb.js";import"./Link-DRNzcX72.js";import"./Tag-_NvjgZSh.js";import"./IconButton-VbyQpYoj.js";import"./TabStrip-BOIRvcyk.js";import"./CollapseButton-DBusgxzq.js";import"./fieldProps-COVwCESZ.js";import"./useLoadingDelay-BAc2eSFh.js";import"./StatusMessage-SUqGTP7c.js";import"./Spinner-CJB11uVB.js";import"./Alert-D6TrOvPT.js";import"./statusLabel-B2EFyunL.js";import"./Group-jc-b7eH1.js";import"./Popover-atSrjHpU.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Toolbar-W8e0vWoF.js";import"./SessionEndedMessage-C7lM0WVx.js";import"./Stack-O704Rvb4.js";import"./Skeleton-B903cVsJ.js";import"./Dialog-CPn6-T8s.js";import"./HtmlReadonlyField-Dzj5QUnu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./ChromeFormAction-ITbCyC7r.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-BC50p06p.js";import"./MoneyField-DyS-xPo-.js";import"./plainControl-CP5nF_3K.js";import"./UnsavedChangesIndicator-DErFRM8u.js";import"./TabItem-Ym3CGwx-.js";import"./Textarea-gZx1Lwxu.js";import"./TextInput-BSTOLBcP.js";import"./HiddenField-DsFGxXeX.js";import"./DateField-km5wBQ2_.js";import"./TimeField-CpXiD1aL.js";import"./DatetimeField-CdW9kOsG.js";import"./CheckboxField-DgN0CIbQ.js";import"./Checkbox-DsoKok2e.js";import"./SingleSelectField-DliVjZON.js";import"./Select-2T9y2H9N.js";import"./OptionsetField-9uKG9UpH.js";import"./RadioGroup-CYw8r4I-.js";import"./CheckboxSetField-D2aiYqSS.js";import"./CheckboxGroup-D6Ls22HG.js";import"./PermissionCheckboxSetField-BzvZn6qX.js";import"./ListboxField-gQzFQE24.js";import"./Combobox-gylq5Cqd.js";import"./ReadonlyField-DA5FiWLl.js";import"./LookupField-BsnQ0rCm.js";import"./HeaderField-CfsT6gMZ.js";import"./Heading-_e2-laoS.js";import"./LabelField-eY2g7Pew.js";import"./StandaloneLabel-B2ykM7qY.js";import"./CompositeField-BAU0H6LH.js";import"./FieldGroup-DWB09_UD.js";import"./ToggleCompositeField-DPCMCRy_.js";import"./Disclosure-BXkRGiD4.js";import"./Tabs-Vzt4phQM.js";import"./MenuField-sXKuOzZT.js";import"./DataTable-DqLCJzoh.js";import"./Pagination-DawQ4uuq.js";import"./Toast-CRQ0cOaa.js";import"./ConfirmDialog-Cmf27qhu.js";import"./VersionedBadge-Ddgg2ZjE.js";import"./Badge-DDBr7O0G.js";const y={1:{title:"Our team",description:"Our team",canDelete:!0,versionState:"published",typeKey:"sitetree",sort:1},2:{title:"Silverstripe",description:"https://www.silverstripe.org",canDelete:!0,versionState:"draft",typeKey:"external",sort:2},3:{title:"Annual report",description:"annual-report.pdf",canDelete:!1,versionState:"modified",typeKey:"file",sort:3},7:{title:"New link",description:"https://example.org",canDelete:!0,versionState:"draft",typeKey:"external",sort:4}},M={sitetree:{key:"sitetree",title:"Page on this site",allowed:!0,priority:0},external:{key:"external",title:"Link to external URL",allowed:!0,priority:20},file:{key:"file",title:"Link to a file",allowed:!0,priority:30},email:{key:"email",title:"Link to email address",allowed:!1,priority:40}};function F(e,t,i){return{name:e,id:`${i}_${e}`,type:"text",schemaType:"Text",component:null,holderId:`${i}_${e}_Holder`,title:t,source:null,extraClass:"text",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:[],attributes:{class:"text"},autoFocus:!1,data:{maxlength:null},componentCandidates:["SilverStripe\\Forms\\TextField","SilverStripe\\Forms\\FormField"]}}function L(e,t,i){return{name:e,id:`${t}_${e}`,value:i,message:null,data:[]}}function g(e){const t="Form_linkForm",i=`admin/linkfield/linkForm/${e}`,u=y[e];return{id:`admin/linkfield/schema/linkForm/${e}`,schema:{name:"linkForm",id:t,action:i,method:"POST",attributes:{id:t,action:i,method:"POST",enctype:"application/x-www-form-urlencoded",target:null,class:""},data:[],fields:[F("LinkText","Link text",t),F("ExternalUrl","External URL",t)],actions:[{name:"action_save",id:`${t}_action_save`,type:"submit",schemaType:null,component:"FormAction",holderId:`${t}_action_save_Holder`,title:e===0?"Create link":"Update link",source:null,extraClass:"action btn btn--primary btn-primary",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:[],attributes:{class:"action btn btn--primary btn-primary",type:"submit"},autoFocus:!1,data:{icon:"add-circle"},componentCandidates:["SilverStripe\\Forms\\FormAction","FormAction"]}]},state:{id:t,fields:[L("LinkText",t,u?.title??""),L("ExternalUrl",t,u?.description??"")],messages:[]}}}function x(e){const t=g(e);return{id:`admin/linkfield/linkForm/${e}?typeKey=external`,state:t.state}}function v(e={}){return{id:"Form_EditForm_CallToAction",name:"CallToAction",key:"CallToAction",type:"text",schemaType:"Custom",component:"LinkField",title:"Call to action",description:null,readOnly:!1,disabled:!1,value:0,message:null,data:{},source:[],children:[],types:M,ownerID:15,ownerClass:"Page",ownerRelation:"CallToAction",excludeLinkTextField:!1,isMulti:!1,maximumLinks:null,...e}}const c=(e={})=>v({id:"Form_EditForm_FooterLinks",name:"FooterLinks",key:"FooterLinks",title:"Footer links",ownerRelation:"FooterLinks",isMulti:!0,value:[],...e}),C=({field:e,value:t})=>{const i=A(),u=w.useMemo(()=>E(i),[i]),[b,S]=w.useState(t);return T.jsx(u,{field:e,value:b,onChange:S,onBlur:()=>{},submitting:!1,renderFields:()=>null,autofill:()=>{}})},ut={title:"Modules/Fields/LinkField",component:C,tags:["autodocs"],decorators:[_],parameters:{chrome:{path:"/pages/edit/show/15",module:"silverstripe-admin-fields",responses:{"admin/linkfield/data":{body:y},"admin/linkfield/schema/linkForm/0":{body:g(0)},"admin/linkfield/schema/linkForm/2":{body:g(2)},"admin/linkfield/linkForm/0":{body:x(7)},"admin/linkfield/linkForm/2":{body:x(2)},"admin/linkfield/delete/1":{status:204,body:null},"admin/linkfield/delete/2":{status:204,body:null},"admin/linkfield/delete/7":{status:204,body:null},"admin/linkfield/sort":{status:204,body:null}}},docs:{description:{component:"The linkfield module's LinkField and MultiLinkField: the field's links with their type and description, an Add link menu of the allowed types, editing in the chrome's SchemaFormDialog, delete or archive after a confirm, and Move up and Move down on a multi-link field. The stories answer the module's endpoints, so adding, editing, removing and sorting work; the edit form is cut to a link's text and URL."}}},args:{field:v(),value:0}},r={},o={args:{value:2}},a={play:async({canvasElement:e})=>{(await h(()=>e.querySelector('[aria-haspopup="menu"]'),"the Add link button")).click(),await h(()=>e.ownerDocument.querySelector('[role="menu"] [role="menuitem"]'),"the open Add link menu")}},n={args:{value:2},play:async({canvasElement:e})=>{(await h(()=>e.querySelector("#Form_EditForm_CallToAction_link_2:not([disabled])"),"the link row")).click(),await h(()=>e.ownerDocument.querySelector("dialog[open] #Form_linkForm_LinkText"),"the link form")}},s={args:{field:c(),value:[1,2,3]}},f={args:{field:c({maximumLinks:2}),value:[1,2]}},k={args:{field:c({readOnly:!0}),value:[1,2,3]}},l={args:{field:c(),value:[1,2,3]},parameters:{chrome:{path:"/pages/edit/show/15",module:"silverstripe-admin-fields",responses:{"admin/linkfield/data":{body:y,delay:1/0}}}}},d={name:"Loading, answered after 2 s",args:{field:c(),value:[1,2,3]},parameters:{chrome:{path:"/pages/edit/show/15",module:"silverstripe-admin-fields",responses:{"admin/linkfield/data":{body:y,delay:2e3}}}}},m={args:{field:v({validation:{required:!0}})}},p={args:{value:2},parameters:{chrome:{path:"/pages/edit/show/15",module:"silverstripe-admin-fields",responses:{"admin/linkfield/data":{status:500,body:{message:"Server error"}}}}}},ft=["Empty","WithLink","AddMenuOpen","Editing","MultiLink","MultiAtMaximum","ReadOnly","Loading","LoadingThenLoaded","Required","LoadFailed"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source},description:{story:"A has_one with no link yet: only the Add link menu.",...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: 2
  }
}`,...o.parameters?.docs?.source},description:{story:"A has_one holding a link, so there is nothing to add.",...o.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('[aria-haspopup="menu"]'), 'the Add link button')).click();
    await waitFor(() => canvasElement.ownerDocument.querySelector('[role="menu"] [role="menuitem"]'), 'the open Add link menu');
  }
}`,...a.parameters?.docs?.source},description:{story:"The Add link menu open.",...a.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    value: 2
  },
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('#Form_EditForm_CallToAction_link_2:not([disabled])'), 'the link row')).click();
    await waitFor(() => canvasElement.ownerDocument.querySelector('dialog[open] #Form_linkForm_LinkText'), 'the link form');
  }
}`,...n.parameters?.docs?.source},description:{story:"The edit dialog, opened from the link's row.",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    field: multi(),
    value: [1, 2, 3]
  }
}`,...s.parameters?.docs?.source},description:{story:"A has_many in published, draft and modified states, the last one not deletable. The rows move up and down.",...s.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    field: multi({
      maximumLinks: 2
    }),
    value: [1, 2]
  }
}`,...f.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    field: multi({
      readOnly: true
    }),
    value: [1, 2, 3]
  }
}`,...k.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    field: multi(),
    value: [1, 2, 3]
  },
  parameters: {
    chrome: {
      path: '/pages/edit/show/15',
      module: 'silverstripe-admin-fields',
      responses: {
        'admin/linkfield/data': {
          body: linkData,
          delay: Infinity
        }
      }
    }
  }
}`,...l.parameters?.docs?.source},description:{story:"The rows hold placeholders while the data of the links loads, which here never ends.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Loading, answered after 2 s',
  args: {
    field: multi(),
    value: [1, 2, 3]
  },
  parameters: {
    chrome: {
      path: '/pages/edit/show/15',
      module: 'silverstripe-admin-fields',
      responses: {
        'admin/linkfield/data': {
          body: linkData,
          delay: 2000
        }
      }
    }
  }
}`,...d.parameters?.docs?.source},description:{story:"The data of the links arrives after two seconds, after the status message says it is loading.",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    field: field({
      validation: {
        required: true
      }
    })
  }
}`,...m.parameters?.docs?.source},description:{story:`A required field: the group's description reads "Required" after the other descriptions.`,...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: 2
  },
  parameters: {
    chrome: {
      path: '/pages/edit/show/15',
      module: 'silverstripe-admin-fields',
      responses: {
        'admin/linkfield/data': {
          status: 500,
          body: {
            message: 'Server error'
          }
        }
      }
    }
  }
}`,...p.parameters?.docs?.source},description:{story:"The links' data could not be read.",...p.parameters?.docs?.description}}};export{a as AddMenuOpen,n as Editing,r as Empty,p as LoadFailed,l as Loading,d as LoadingThenLoaded,f as MultiAtMaximum,s as MultiLink,k as ReadOnly,m as Required,o as WithLink,ft as __namedExportsOrder,ut as default};
