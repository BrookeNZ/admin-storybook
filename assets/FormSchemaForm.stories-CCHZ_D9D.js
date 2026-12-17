import{j as f}from"./jsx-runtime-u17CrQMm.js";import{r as S}from"./iframe-DttwC-UU.js";import{w as b,F as v,u as E}from"./chrome-CUU_oMC5.js";import{s as y}from"./settingsForm.fixtures-BIRbIGHh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CLHolxqx.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./linkContext-A2A3d-RT.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-BaVtUSgZ.js";import"./relogin-BmkD8zsl.js";import"./Dialog-Dj596jN1.js";import"./Alert-DoUmv9Sd.js";import"./NoticeShell-LiXvQONe.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./children-PqTsRWE8.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-DAHDVJin.js";import"./tabStripRuleContext-7OfBDBJa.js";import"./formSchema-xAptfZno.js";import"./fieldProps-DyLbL8hW.js";import"./Toast-c8Oe2saY.js";import"./useMergedRef-CPIhMyKO.js";import"./LiteralField-tmXeoh12.js";import"./alertClasses-ACnMi_3E.js";import"./Literal-CHxSWT6q.js";import"./FieldHolderParts-DNxcW067.js";import"./actionIcons-CmygfBfa.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./Tag-Bn5QvTgN.js";import"./TabStrip-BSkdEfqq.js";import"./InvalidMark-BSK4LANo.js";import"./Text-DrCnfOFi.js";import"./Link-CaJpVHdV.js";import"./CollapseButton-DZ8vDGTK.js";import"./useLoadingDelay-Cl4lYeHG.js";import"./StatusMessage-D6vnG0qi.js";import"./FormMessages-Dvqw67G3.js";import"./Group-ChO4wEfW.js";import"./ChoiceMenu-CaQxG_cp.js";import"./Popover-BNspI00w.js";import"./SearchField-D-q73R60.js";import"./AnchoredLayer-Q7oerUGa.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-D08NsGx8.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-DasivV_o.js";import"./ErrorText-Df6ODFER.js";import"./HtmlReadonlyField-CslT0Px2.js";import"./FieldHolder-rZWvDZX7.js";import"./Tip-DcSM75h-.js";import"./ServerHtmlField-BX3fGYHk.js";import"./ChromeFormAction-b-PXBzWd.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-ChMqREtX.js";import"./MoneyField-DuwnFgNr.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-CrSHBmwi.js";import"./TabItem-BYoTlm-X.js";import"./Textarea-CdW-swxJ.js";import"./TextInput-1I2xxCMA.js";import"./NumberField-BkIY2gve.js";import"./HiddenField-DOrUjJkf.js";import"./DateField-GtZojnlU.js";import"./TimeField-Dgzhv3YI.js";import"./DatetimeField-D0fz-ij4.js";import"./CheckboxField-BxacB04K.js";import"./Checkbox-Do1gfYqf.js";import"./SingleSelectField-CZuiaf_k.js";import"./Select-Dws_TreI.js";import"./OptionsetField-CFsvIa4p.js";import"./RadioGroup-KL0d2srp.js";import"./ChoiceGroup-Dj94VaGU.js";import"./CheckboxSetField-B4s4FDeZ.js";import"./CheckboxGroup-Bu1Llt-O.js";import"./PermissionCheckboxSetField-CQjfFsH0.js";import"./ListboxField-C7UlL8tl.js";import"./Combobox-DCslIIzU.js";import"./ReadonlyField-5zG9nQwz.js";import"./LookupField-D28ooT1I.js";import"./HeaderField-DD08cwkK.js";import"./LabelField-cFbbMlzC.js";import"./StandaloneLabel-1yGuTKCm.js";import"./CompositeField-DdzI70f1.js";import"./FieldGroup-B1rS_Vht.js";import"./ToggleCompositeField-DYbbUWZe.js";import"./Disclosure-mZHSHIPt.js";import"./Tabs-CSZYje3O.js";import"./MenuField-CX1vZ7Pi.js";import"./DataTable-sh_w9VQc.js";import"./Card-ZaqZUaeL.js";import"./Pagination-H4QPvOHI.js";import"./TagList-B_5SWB4d.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-mbXdf1if.js";/* empty css               */const e=(r,t)=>({name:r,id:`Form_EditForm_${r}`,type:"text",schemaType:"String",component:null,holderId:`Form_EditForm_${r}_Holder`,title:r,readOnly:!1,disabled:!1,validation:[],data:[],...t}),c="admin/acme/schema/EditForm",w={id:c,schema:{name:"EditForm",id:"Form_EditForm",action:"admin/acme/EditForm/",method:"POST",attributes:{id:"Form_EditForm"},fields:[e("Options",{component:"PopoverField",schemaType:"Structural",title:"Options",children:[e("Code",{component:"Acme\\Forms\\CodeField",title:"Code",description:"Up to five characters"})]})],actions:[e("action_save",{type:"submit",schemaType:null,component:"FormAction",title:"Save",primary:!0})]},state:{id:"Form_EditForm",fields:[{name:"Code",id:"Form_EditForm_Code",value:"Too long",message:null,data:[]}],messages:[]}},h="admin/acme/schema/EditForm/3",F="admin/acme/EditForm/field/Members/rows",d={id:h,schema:{name:"EditForm",id:"Form_EditForm",action:"admin/acme/EditForm/",method:"POST",attributes:{id:"Form_EditForm"},fields:[e("Title",{title:"Team name"}),e("Members",{type:null,schemaType:"Custom",componentCandidates:["SilverStripe\\Forms\\GridField\\GridField","SilverStripe\\Forms\\FormField"],title:"Members",data:{rowsUrl:F,toolbar:"none",toolbarHeader:!0}}),e("Motto",{title:"Motto"})],actions:[e("action_save",{type:"submit",schemaType:null,component:"FormAction",title:"Save",primary:!0})]},state:{id:"Form_EditForm",fields:[{name:"Title",id:"Form_EditForm_Title",value:"Content team",message:null,data:[]},{name:"Motto",id:"Form_EditForm_Motto",value:"Kia kaha",message:null,data:[]}],messages:[]}},g=(r,t,l)=>({id:r,title:t,cells:{Name:{value:t},Email:{value:l}},actions:[]}),T={grid:{name:"Members",title:null,modelClass:"Member",pluralName:"Members",readonly:!1,layout:"table",links:{self:F}},columns:[{name:"Name",title:"Name",sortable:!1,actions:!1,cell:null},{name:"Email",title:"Email",sortable:!1,actions:!1,cell:null}],rows:[g(1,"Aroha Ngata","aroha@example.com"),g(2,"Ben Smith","ben@example.com")],sort:[],filter:null,pagination:null,bulkActions:[],slots:{},emptyText:"No members"},p="admin/acme/schema/EditForm/4",_={id:p,schema:{...d.schema,fields:[e("Title",{title:"Team name"}),e("Members",{type:null,schemaType:"Custom",componentCandidates:["SilverStripe\\Forms\\GridField\\GridField","SilverStripe\\Forms\\FormField"],title:"Members",fallback:{html:"<table><caption>Members</caption><tr><td>Aroha Ngata</td><td>aroha@example.com</td></tr></table>"}}),e("Spacer",{type:null,schemaType:"Structural",component:"LiteralField",title:null}),e("Motto",{title:"Motto"})]},state:{...d.state,id:p,fields:[...d.state.fields,{name:"Spacer",id:"Form_EditForm_Spacer",value:"<!-- Members are managed in the directory -->",message:null,data:[]}]}},u="admin/settings/schema/EditForm",_r={title:"Chrome/FormSchemaForm",component:v,decorators:[b],parameters:{layout:"fullscreen",chrome:{path:"/settings",responses:{[u]:{body:y,delay:1/0}}},docs:{description:{component:"A FormSchema form while its schema first loads. A page form draws placeholder fields and an action bar in its own shape; a headless form, in a dialog or a block row, draws only a status line. Either says it is loading once the wait passes 300 ms."}}},args:{schemaUrl:u}},s={},o={name:"Loading, answered after 2 s",parameters:{chrome:{path:"/settings",responses:{[u]:{body:y,delay:2e3}}}}},n={name:"Loading, headless",args:{headless:!0,inset:!0}},U=r=>{const t=E();return S.useEffect(()=>t.components.register("Acme\\Forms\\CodeField",t.components.get("TextField"),{validate:l=>String(l??"").length>5?"Five characters at most.":null}),[t]),f.jsx(v,{...r})},a={name:"Field validator, in a closed popover",args:{schemaUrl:c},parameters:{chrome:{path:"/acme",responses:{[c]:{body:w}}}},render:r=>f.jsx(U,{...r})},i={name:"Grid in a page form, full width",args:{schemaUrl:h},parameters:{chrome:{path:"/acme",responses:{[h]:{body:d},[F]:{body:T}}}}},m={name:"Grid as server HTML in a page form",args:{schemaUrl:p},parameters:{chrome:{path:"/acme",responses:{[p]:{body:_}}}}},Ur=["Loading","LoadingThenLoaded","LoadingHeadless","FieldValidator","GridFullWidth","GridServerHtml"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source},description:{story:"The Settings form arrives after two seconds and replaces the placeholder.",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Loading, headless',
  args: {
    headless: true,
    inset: true
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source},description:{story:`A field registered with a validator, in a closed popover. Save refuses the stored value without a post: the popover
opens, and the field takes focus with the message under it.`,...a.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Grid in a page form, full width',
  args: {
    schemaUrl: gridSchemaUrl
  },
  parameters: {
    chrome: {
      path: '/acme',
      responses: {
        [gridSchemaUrl]: {
          body: gridEditForm
        },
        [gridRowsUrl]: {
          body: gridRows
        }
      }
    }
  }
}`,...i.parameters?.docs?.source},description:{story:`A page form draws a rule under each top-level field. The grid draws no form rule under it, because it ends on its
own line, edge to edge.`,...i.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Grid as server HTML in a page form',
  args: {
    schemaUrl: serverHtmlGridSchemaUrl
  },
  parameters: {
    chrome: {
      path: '/acme',
      responses: {
        [serverHtmlGridSchemaUrl]: {
          body: serverHtmlGridEditForm
        }
      }
    }
  }
}`,...m.parameters?.docs?.source},description:{story:"A grid with no rows endpoint renders as server HTML and keeps the rule of the form. A literal that holds only a comment takes none.",...m.parameters?.docs?.description}}};export{a as FieldValidator,i as GridFullWidth,m as GridServerHtml,s as Loading,n as LoadingHeadless,o as LoadingThenLoaded,Ur as __namedExportsOrder,_r as default};
