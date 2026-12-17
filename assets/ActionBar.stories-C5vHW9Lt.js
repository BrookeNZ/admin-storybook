import{w as n,F as c,a as d}from"./chrome-CUU_oMC5.js";import{s as l}from"./settingsForm.fixtures-BIRbIGHh.js";import{m as i,a as s}from"./ActionBar.fixtures-DjWHC2l7.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CLHolxqx.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./linkContext-A2A3d-RT.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-BaVtUSgZ.js";import"./relogin-BmkD8zsl.js";import"./Dialog-Dj596jN1.js";import"./Alert-DoUmv9Sd.js";import"./NoticeShell-LiXvQONe.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./children-PqTsRWE8.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-DAHDVJin.js";import"./tabStripRuleContext-7OfBDBJa.js";import"./formSchema-xAptfZno.js";import"./fieldProps-DyLbL8hW.js";import"./Toast-c8Oe2saY.js";import"./useMergedRef-CPIhMyKO.js";import"./LiteralField-tmXeoh12.js";import"./alertClasses-ACnMi_3E.js";import"./Literal-CHxSWT6q.js";import"./FieldHolderParts-DNxcW067.js";import"./actionIcons-CmygfBfa.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./Tag-Bn5QvTgN.js";import"./TabStrip-BSkdEfqq.js";import"./InvalidMark-BSK4LANo.js";import"./Text-DrCnfOFi.js";import"./Link-CaJpVHdV.js";import"./CollapseButton-DZ8vDGTK.js";import"./useLoadingDelay-Cl4lYeHG.js";import"./StatusMessage-D6vnG0qi.js";import"./FormMessages-Dvqw67G3.js";import"./Group-ChO4wEfW.js";import"./ChoiceMenu-CaQxG_cp.js";import"./Popover-BNspI00w.js";import"./SearchField-D-q73R60.js";import"./AnchoredLayer-Q7oerUGa.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-D08NsGx8.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-DasivV_o.js";import"./ErrorText-Df6ODFER.js";import"./HtmlReadonlyField-CslT0Px2.js";import"./FieldHolder-rZWvDZX7.js";import"./Tip-DcSM75h-.js";import"./ServerHtmlField-BX3fGYHk.js";import"./ChromeFormAction-b-PXBzWd.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-ChMqREtX.js";import"./MoneyField-DuwnFgNr.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-CrSHBmwi.js";import"./TabItem-BYoTlm-X.js";import"./Textarea-CdW-swxJ.js";import"./TextInput-1I2xxCMA.js";import"./NumberField-BkIY2gve.js";import"./HiddenField-DOrUjJkf.js";import"./DateField-GtZojnlU.js";import"./TimeField-Dgzhv3YI.js";import"./DatetimeField-D0fz-ij4.js";import"./CheckboxField-BxacB04K.js";import"./Checkbox-Do1gfYqf.js";import"./SingleSelectField-CZuiaf_k.js";import"./Select-Dws_TreI.js";import"./OptionsetField-CFsvIa4p.js";import"./RadioGroup-KL0d2srp.js";import"./ChoiceGroup-Dj94VaGU.js";import"./CheckboxSetField-B4s4FDeZ.js";import"./CheckboxGroup-Bu1Llt-O.js";import"./PermissionCheckboxSetField-CQjfFsH0.js";import"./ListboxField-C7UlL8tl.js";import"./Combobox-DCslIIzU.js";import"./ReadonlyField-5zG9nQwz.js";import"./LookupField-D28ooT1I.js";import"./HeaderField-DD08cwkK.js";import"./LabelField-cFbbMlzC.js";import"./StandaloneLabel-1yGuTKCm.js";import"./CompositeField-DdzI70f1.js";import"./FieldGroup-B1rS_Vht.js";import"./ToggleCompositeField-DYbbUWZe.js";import"./Disclosure-mZHSHIPt.js";import"./Tabs-CSZYje3O.js";import"./MenuField-CX1vZ7Pi.js";import"./DataTable-sh_w9VQc.js";import"./Card-ZaqZUaeL.js";import"./Pagination-H4QPvOHI.js";import"./TagList-B_5SWB4d.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-mbXdf1if.js";/* empty css               */const p="admin/settings/schema/EditForm",lt={title:"Chrome/Form action bar",component:c,decorators:[n],parameters:{layout:"fullscreen",chrome:{path:"/settings",responses:{[p]:{body:l}}},docs:{description:{component:"The chrome's use of the Toolbar: the action bar FormSchemaForm draws at the foot of every CMS form, here the Settings form with its Save action and unsaved changes indicator. With a preview URL in the section header it ends with Share and the preview mode menu."}}},args:{schemaUrl:p,trackUnsavedChanges:!0}},o={},e={play:async({canvasElement:a})=>{const m=await d(()=>a.querySelector("#Form_EditForm_Tagline"),"the tagline field");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(m,"Built in bamboo"),m.dispatchEvent(new Event("input",{bubbles:!0}))}},r={args:{schemaUrl:i(2)},parameters:{chrome:{path:"/security",responses:{[i(2)]:{body:s({id:2,previous:1,next:3})}}}}},t={args:{schemaUrl:i(1)},parameters:{chrome:{path:"/security",responses:{[i(1)]:{body:s({id:1,previous:null,next:2})}}}}},ht=["Default","UnsavedChanges","RecordNavigation","FirstRecord"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = await waitFor(() => canvasElement.querySelector<HTMLInputElement>('#Form_EditForm_Tagline'), 'the tagline field');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'Built in bamboo');
    input.dispatchEvent(new Event('input', {
      bubbles: true
    }));
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    schemaUrl: memberSchemaUrl(2)
  },
  parameters: {
    chrome: {
      path: '/security',
      responses: {
        [memberSchemaUrl(2)]: {
          body: memberEditForm({
            id: 2,
            previous: 1,
            next: 3
          })
        }
      }
    }
  }
}`,...r.parameters?.docs?.source},description:{story:"A GridField record form: its action bar ends with the previous and next record links and the add new record link.",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    schemaUrl: memberSchemaUrl(1)
  },
  parameters: {
    chrome: {
      path: '/security',
      responses: {
        [memberSchemaUrl(1)]: {
          body: memberEditForm({
            id: 1,
            previous: null,
            next: 2
          })
        }
      }
    }
  }
}`,...t.parameters?.docs?.source},description:{story:"The first record of the list has no previous record, so that link is disabled.",...t.parameters?.docs?.description}}};export{o as Default,t as FirstRecord,r as RecordNavigation,e as UnsavedChanges,ht as __namedExportsOrder,lt as default};
