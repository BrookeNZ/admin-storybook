import{j as o}from"./jsx-runtime-u17CrQMm.js";import{r as y}from"./iframe-Bp4XEeWu.js";import{w as S,a as v,u as j}from"./chrome-DICmXh2a.js";import{f as k,c as U}from"./UploadField-Ck3LLqlU.js";import{D as q}from"./Dialog-CPn6-T8s.js";import{C as z}from"./Checkbox-DsoKok2e.js";import{B as F}from"./Button-DHgBO9qn.js";import"./preload-helper-PPVm8Dsz.js";import"./index-COqgY-Gd.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./linkContext-CBN41KYV.js";import"./LiteralField-DxpTwfu4.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./Literal-a5JiZNyY.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./actionIcons-Dew1qfUw.js";import"./icons-DOjFVvtC.js";import"./ButtonBase-DJJsj7qL.js";import"./Link-DRNzcX72.js";import"./IconLabel-gM4A6eQb.js";import"./Tag-_NvjgZSh.js";import"./IconButton-VbyQpYoj.js";import"./TabStrip-BOIRvcyk.js";import"./CollapseButton-DBusgxzq.js";import"./fieldProps-COVwCESZ.js";import"./useLoadingDelay-BAc2eSFh.js";import"./StatusMessage-SUqGTP7c.js";import"./Spinner-CJB11uVB.js";import"./Alert-D6TrOvPT.js";import"./statusLabel-B2EFyunL.js";import"./Group-jc-b7eH1.js";import"./Popover-atSrjHpU.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Toolbar-W8e0vWoF.js";import"./SessionEndedMessage-C7lM0WVx.js";import"./Stack-O704Rvb4.js";import"./Skeleton-B903cVsJ.js";import"./HtmlReadonlyField-Dzj5QUnu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./ChromeFormAction-ITbCyC7r.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-BC50p06p.js";import"./MoneyField-DyS-xPo-.js";import"./plainControl-CP5nF_3K.js";import"./UnsavedChangesIndicator-DErFRM8u.js";import"./TabItem-Ym3CGwx-.js";import"./Textarea-gZx1Lwxu.js";import"./TextInput-BSTOLBcP.js";import"./HiddenField-DsFGxXeX.js";import"./DateField-km5wBQ2_.js";import"./TimeField-CpXiD1aL.js";import"./DatetimeField-CdW9kOsG.js";import"./CheckboxField-DgN0CIbQ.js";import"./SingleSelectField-DliVjZON.js";import"./Select-2T9y2H9N.js";import"./OptionsetField-9uKG9UpH.js";import"./RadioGroup-CYw8r4I-.js";import"./CheckboxSetField-D2aiYqSS.js";import"./CheckboxGroup-D6Ls22HG.js";import"./PermissionCheckboxSetField-BzvZn6qX.js";import"./ListboxField-gQzFQE24.js";import"./Combobox-gylq5Cqd.js";import"./ReadonlyField-DA5FiWLl.js";import"./LookupField-BsnQ0rCm.js";import"./HeaderField-CfsT6gMZ.js";import"./Heading-_e2-laoS.js";import"./LabelField-eY2g7Pew.js";import"./StandaloneLabel-B2ykM7qY.js";import"./CompositeField-BAU0H6LH.js";import"./FieldGroup-DWB09_UD.js";import"./ToggleCompositeField-DPCMCRy_.js";import"./Disclosure-BXkRGiD4.js";import"./Tabs-Vzt4phQM.js";import"./MenuField-sXKuOzZT.js";import"./DataTable-DqLCJzoh.js";import"./Pagination-DawQ4uuq.js";import"./Toast-CRQ0cOaa.js";const x={id:11,title:"Hero",name:"hero.jpg",extension:"jpg",size:185344,category:"image",exists:!0},C={id:12,title:"Team",name:"team.png",extension:"png",size:40789,category:"image",exists:!0},b=[{id:11,title:"Hero",extension:"jpg",category:"image",thumbnail:null,size:"181 KB"},{id:12,title:"Team",extension:"png",category:"image",thumbnail:null,size:"40 KB"},{id:13,title:"Map",extension:"png",category:"image",thumbnail:null,size:"24 KB"}],A={createFile:{url:"admin/pages/edit/EditForm/1/field/Images/upload/"}},I=({open:i,onClose:t,onPick:a,attachedIds:g=[]})=>{const[r,s]=y.useState([]);return o.jsx(q,{open:i,onClose:t,heading:"Choose existing",footer:o.jsxs(o.Fragment,{children:[o.jsx(F,{variant:"primary",disabled:r.length===0,onClick:()=>a(b.filter(e=>r.includes(e.id))),children:"Insert"}),o.jsx(F,{variant:"secondary",onClick:t,children:"Cancel"})]}),children:b.map(e=>o.jsx(z,{label:e.title,checked:r.includes(e.id),disabled:g.includes(e.id),onChange:h=>s(h?[...r,e.id]:r.filter(f=>f!==e.id))},e.id))})},O=({data:i,value:t,readOnly:a=!1,required:g=!1,picker:r=!0})=>{const s=j(),e=y.useMemo(()=>(r&&s.components.register(k,I),U(s)),[s,r]),[h,f]=y.useState(t),E={id:"Form_EditForm_Images",name:"Images",title:"Images",schemaType:"Custom",component:"UploadField",readOnly:a,validation:g?{required:!0}:[],data:{endpoints:A,canUpload:!0,canAttach:!0,maxFilesize:2,...i}};return o.jsx(e,{field:E,value:h,onChange:f,onBlur:()=>{},submitting:!1,renderFields:()=>null,autofill:()=>{}})},ct={title:"Modules/Fields/UploadField",component:O,decorators:[S],parameters:{chrome:{path:"/pages/edit/show/1",module:"silverstripe/admin-fields"},docs:{description:{component:`Asset-admin's UploadField: "Upload new or Choose existing" while there is room, a row per attached file, and a row per upload with its progress bar and cancel button, or its reason once refused. Choose existing opens the files module's picker, drawn here by a stand-in, or a loading dialog until that module registers it.`}}},args:{data:{},value:{Files:[]}}},n={},m={args:{data:{multi:!0,maxFiles:3,files:[x,C]},value:{Files:[11,12]}}},w=async({canvasElement:i})=>{(await v(()=>Array.from(i.querySelectorAll("button")).find(a=>a.textContent==="Choose existing"),"the Choose existing button")).click()},p={args:{data:{multi:!0,maxFiles:3,files:[x]},value:{Files:[11]}},play:w},l={args:{data:{multi:!0},picker:!1},play:w},d={args:{data:{maxFilesize:1e-6}},play:async({canvasElement:i})=>{const t=await v(()=>i.querySelector('input[type="file"]'),"the file input");Object.defineProperty(t,"files",{value:[new File(["too big"],"big.png",{type:"image/png"})],configurable:!0}),t.dispatchEvent(new Event("change",{bubbles:!0}))}},c={args:{data:{multi:!0,files:[x,C]},value:{Files:[11,12]},readOnly:!0}},u={args:{required:!0}},ut=["Empty","Attached","ChoosingExisting","PickerNotLoaded","RefusedUpload","ReadOnly","Required"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      multi: true,
      maxFiles: 3,
      files: [hero, team]
    },
    value: {
      Files: [11, 12]
    }
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      multi: true,
      maxFiles: 3,
      files: [hero]
    },
    value: {
      Files: [11]
    }
  },
  play: openChooser
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      multi: true
    },
    picker: false
  },
  play: openChooser
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      maxFilesize: 0.000001
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = await waitFor(() => canvasElement.querySelector<HTMLInputElement>('input[type="file"]'), 'the file input');
    Object.defineProperty(input, 'files', {
      value: [new File(['too big'], 'big.png', {
        type: 'image/png'
      })],
      configurable: true
    });
    input.dispatchEvent(new Event('change', {
      bubbles: true
    }));
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      multi: true,
      files: [hero, team]
    },
    value: {
      Files: [11, 12]
    },
    readOnly: true
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...u.parameters?.docs?.source}}};export{m as Attached,p as ChoosingExisting,n as Empty,l as PickerNotLoaded,c as ReadOnly,d as RefusedUpload,u as Required,ut as __namedExportsOrder,ct as default};
