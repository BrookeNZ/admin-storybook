import{w as c,G as b}from"./chrome-DICmXh2a.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./index-COqgY-Gd.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./linkContext-CBN41KYV.js";import"./LiteralField-DxpTwfu4.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./Literal-a5JiZNyY.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./actionIcons-Dew1qfUw.js";import"./icons-DOjFVvtC.js";import"./Button-DHgBO9qn.js";import"./ButtonBase-DJJsj7qL.js";import"./IconLabel-gM4A6eQb.js";import"./Link-DRNzcX72.js";import"./Tag-_NvjgZSh.js";import"./IconButton-VbyQpYoj.js";import"./TabStrip-BOIRvcyk.js";import"./CollapseButton-DBusgxzq.js";import"./fieldProps-COVwCESZ.js";import"./useLoadingDelay-BAc2eSFh.js";import"./StatusMessage-SUqGTP7c.js";import"./Spinner-CJB11uVB.js";import"./Alert-D6TrOvPT.js";import"./statusLabel-B2EFyunL.js";import"./Group-jc-b7eH1.js";import"./Popover-atSrjHpU.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Toolbar-W8e0vWoF.js";import"./SessionEndedMessage-C7lM0WVx.js";import"./Stack-O704Rvb4.js";import"./Skeleton-B903cVsJ.js";import"./Dialog-CPn6-T8s.js";import"./HtmlReadonlyField-Dzj5QUnu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./ChromeFormAction-ITbCyC7r.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-BC50p06p.js";import"./MoneyField-DyS-xPo-.js";import"./plainControl-CP5nF_3K.js";import"./UnsavedChangesIndicator-DErFRM8u.js";import"./TabItem-Ym3CGwx-.js";import"./Textarea-gZx1Lwxu.js";import"./TextInput-BSTOLBcP.js";import"./HiddenField-DsFGxXeX.js";import"./DateField-km5wBQ2_.js";import"./TimeField-CpXiD1aL.js";import"./DatetimeField-CdW9kOsG.js";import"./CheckboxField-DgN0CIbQ.js";import"./Checkbox-DsoKok2e.js";import"./SingleSelectField-DliVjZON.js";import"./Select-2T9y2H9N.js";import"./OptionsetField-9uKG9UpH.js";import"./RadioGroup-CYw8r4I-.js";import"./CheckboxSetField-D2aiYqSS.js";import"./CheckboxGroup-D6Ls22HG.js";import"./PermissionCheckboxSetField-BzvZn6qX.js";import"./ListboxField-gQzFQE24.js";import"./Combobox-gylq5Cqd.js";import"./ReadonlyField-DA5FiWLl.js";import"./LookupField-BsnQ0rCm.js";import"./HeaderField-CfsT6gMZ.js";import"./Heading-_e2-laoS.js";import"./LabelField-eY2g7Pew.js";import"./StandaloneLabel-B2ykM7qY.js";import"./CompositeField-BAU0H6LH.js";import"./FieldGroup-DWB09_UD.js";import"./ToggleCompositeField-DPCMCRy_.js";import"./Disclosure-BXkRGiD4.js";import"./Tabs-Vzt4phQM.js";import"./MenuField-sXKuOzZT.js";import"./DataTable-DqLCJzoh.js";import"./Pagination-DawQ4uuq.js";import"./Toast-CRQ0cOaa.js";const o="admin/bamboos/EditForm/field/Bamboos/rows",l=["Silverstripe","Alphonse Karr","Golden Goddess","Fernleaf","Tiny Fern","Riviereorum"],s={grid:{name:"Bamboos",title:null,modelClass:"Bamboo",pluralName:"Bamboos",readonly:!1,layout:"table",links:{self:o}},columns:[{name:"Name",title:"Name",sortable:!0,actions:!1,cell:null},{name:"Habit",title:"Habit",sortable:!1,actions:!1,cell:null}],rows:l.map((m,p)=>({id:p+1,title:m,cells:{Name:{value:m},Habit:{value:p%3===2?"Running":"Clumping"}},actions:[]})),sort:[{field:"Name",direction:"asc"}],filter:{searchField:"Name",schemaUrl:null,placeholder:"Search Bamboos",values:{},active:!1,fields:[]},pagination:{page:1,pageSize:20,totalCount:l.length,totalPages:1},bulkActions:[],slots:{"buttons-before-left":[{component:"GridField.AddNewButton",props:{label:"Add Bamboo",url:"admin/bamboos/EditForm/field/Bamboos/item/new"}}]},emptyText:"No bamboos"},n={id:"Form_EditForm_Ships",name:"Bamboos",title:"Bamboos",data:{rowsUrl:o,toolbar:"control"}},Mo={title:"Chrome/Grid/GridField",component:b,decorators:[c],parameters:{chrome:{responses:{[o]:{body:s}}},docs:{description:{component:"The GridField grid over its rows endpoint. Until the first rows arrive it renders its toolbar band, hidden and as tall as the toolbar kind in `data.toolbar`, above placeholder rows, so the table does not move when the rows arrive."}}},args:{field:n,value:void 0,onChange:()=>{},onBlur:()=>{},submitting:!1,renderFields:()=>null,autofill:()=>{}}},i={},r={parameters:{chrome:{responses:{[o]:{body:s,delay:2e3}}}}},e={parameters:{chrome:{responses:{[o]:{body:s,delay:1/0}}}}},t={args:{field:{...n,data:{rowsUrl:o,toolbar:"button"}}},parameters:{chrome:{responses:{[o]:{body:{...s,filter:null},delay:2e3}}}}},d="admin/bamboos/EditForm/field/BareBamboos/rows",a={args:{field:{...n,data:{rowsUrl:d,toolbar:"none"}}},parameters:{chrome:{responses:{[d]:{body:{...s,filter:null,slots:{}},delay:2e3}}}}},Qo=["Default","SlowFirstLoad","FirstLoad","ButtonToolbar","NoToolbar"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [rowsUrl]: {
          body: payload,
          delay: 2000
        }
      }
    }
  }
}`,...r.parameters?.docs?.source},description:{story:"The rows arrive after two seconds.",...r.parameters?.docs?.description}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [rowsUrl]: {
          body: payload,
          delay: Infinity
        }
      }
    }
  }
}`,...e.parameters?.docs?.source},description:{story:"The rows never arrive.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    field: {
      ...field,
      data: {
        rowsUrl,
        toolbar: 'button'
      }
    }
  },
  parameters: {
    chrome: {
      responses: {
        [rowsUrl]: {
          body: {
            ...payload,
            filter: null
          },
          delay: 2000
        }
      }
    }
  }
}`,...t.parameters?.docs?.source},description:{story:"A grid with only the add button in its toolbar. The rows arrive after two seconds.",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    field: {
      ...field,
      data: {
        rowsUrl: bareRowsUrl,
        toolbar: 'none'
      }
    }
  },
  parameters: {
    chrome: {
      responses: {
        [bareRowsUrl]: {
          body: {
            ...payload,
            filter: null,
            slots: {}
          },
          delay: 2000
        }
      }
    }
  }
}`,...a.parameters?.docs?.source},description:{story:"A grid with nothing in its toolbar, which renders no toolbar band. The rows arrive after two seconds.",...a.parameters?.docs?.description}}};export{t as ButtonToolbar,i as Default,e as FirstLoad,a as NoToolbar,r as SlowFirstLoad,Qo as __namedExportsOrder,Mo as default};
