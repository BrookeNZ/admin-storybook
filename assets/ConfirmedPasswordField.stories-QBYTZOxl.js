import{w as P,F as f,a as d}from"./chrome-D8dgkyt5.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-ByweVtnW.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./linkContext-CKChiqLA.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-BCxSIFZf.js";import"./relogin-BmkD8zsl.js";import"./Dialog-CWnD6mHk.js";import"./Alert-RGAl7-Hk.js";import"./NoticeShell-Cbys2q40.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./children-PbX_wwCM.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./tabStripRuleContext-DwX1YvgE.js";import"./formSchema-KvSQrg4n.js";import"./fieldProps-ChYhALkl.js";import"./Toast-RAYrMC4c.js";import"./useMergedRef-CNYubuiX.js";import"./LiteralField-B8qwOJwM.js";import"./Literal-D4B4awFi.js";import"./FieldHolderParts-lsjlDX1u.js";import"./actionIcons-BtTjvhcc.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./Link-BCf3MWYC.js";import"./Tag-C7ayMYPO.js";import"./TabStrip-CC28zYPA.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-CYxQaHOU.js";import"./useLoadingDelay-Dtu16O2Y.js";import"./StatusMessage-DaBFm7mM.js";import"./FormMessages-nM87Lb2y.js";import"./Group-D8ZwFFSG.js";import"./ChoiceMenu-CDwo3Uuo.js";import"./Popover-BTfaFA1g.js";import"./SearchField-RvR-AcGZ.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./Toolbar-B3KlUtGe.js";import"./SessionEndedMessage-CHCHoTwB.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-kWcibxFb.js";import"./ErrorText-D80LWAnd.js";import"./HtmlReadonlyField-fPJJlg1E.js";import"./FieldHolder-Uw2ud699.js";import"./Tip-Cfd5AjTX.js";import"./ServerHtmlField-D6kRzXqT.js";import"./ChromeFormAction-BIwvDUpX.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-ArhP_G8b.js";import"./MoneyField-Dhx-fPEB.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-BVR8sfZ8.js";import"./TabItem-BCYR6jHJ.js";import"./Textarea-jW3hxIia.js";import"./TextInput-DOYmpj5P.js";import"./NumberField-CQ-GDAZy.js";import"./HiddenField-Lj7Gyqbr.js";import"./DateField-GjzG2-ct.js";import"./TimeField-CxiVU7Nr.js";import"./DatetimeField-C1tO2cjP.js";import"./CheckboxField-PvG349ig.js";import"./Checkbox-CQ6WlG8K.js";import"./SingleSelectField-BVCb3lnv.js";import"./Select-kpqlP0a4.js";import"./OptionsetField-Dqz3z21m.js";import"./RadioGroup-CojVNrDZ.js";import"./ChoiceGroup-jkaD9ATC.js";import"./CheckboxSetField-Drmbss38.js";import"./CheckboxGroup-ByfuCCqp.js";import"./PermissionCheckboxSetField-YE0WGVzG.js";import"./ListboxField-C5fiCWOZ.js";import"./Combobox-BN6amHJm.js";import"./ReadonlyField-CaRPMk_I.js";import"./LookupField-CmD94dD3.js";import"./HeaderField-uy5N_DaV.js";import"./LabelField-BDTRdY-7.js";import"./StandaloneLabel-DoK0OZTf.js";import"./CompositeField-2MgfRTP4.js";import"./FieldGroup-CTbyXlEv.js";import"./ToggleCompositeField-BgUzB5Sx.js";import"./Disclosure-BsK2U1mM.js";import"./Tabs-B1pwk3ZI.js";import"./MenuField-C4Heentu.js";import"./DataTable-DilVf-iC.js";import"./Card-CtoQpQTd.js";import"./Pagination-nhGzr_PR.js";import"./TagList-DO3YQ3nl.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-DKWrhjfh.js";/* empty css               */const c="admin/security/users/EditForm/field/users/item/1",w=`${c}/ItemEditForm/field/Password/strength`,o=(r,t,p="")=>({key:r,id:`Form_ItemEditForm_Password_${r}`,holderId:`Form_ItemEditForm_Password_${r}_Holder`,name:`Password[${r}]`,title:t,rightTitle:p,autocomplete:"off"});function n({showOnClick:r,currentPassword:t=!1,open:p=!1,message:h}){const l=[...t?[o("_CurrentPassword","Current Password")]:[],r?o("_Password","New Password"):o("_Password","Password","If this is left blank then a random password will be automatically generated."),o("_ConfirmPassword","Confirm Password")],u=Object.fromEntries(l.map(F=>[F.key,""]));return r&&(u._PasswordFieldVisible=p?"1":""),{id:`${c}/schema/`,schema:{name:"ItemEditForm",id:"Form_ItemEditForm",action:`${c}/ItemEditForm/`,method:"POST",attributes:{},data:[],fields:[{name:"Password",id:"Form_ItemEditForm_Password",type:"text",schemaType:"Custom",component:"SilverStripe\\Forms\\ConfirmedPasswordField",componentCandidates:["SilverStripe\\Forms\\ConfirmedPasswordField","SilverStripe\\Forms\\FormField"],holderId:"Form_ItemEditForm_Password_Holder",title:null,source:null,extraClass:"confirmedpassword",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:r?{required:!0}:[],attributes:{},autoFocus:!1,data:{inputs:l,showOnClick:r,showOnClickTitle:"Change Password",minStrength:3,strengthUrl:w}}],actions:[]},state:{id:"ItemEditForm",fields:[{name:"Password",id:"Form_ItemEditForm_Password",value:u,message:h??null,data:[]}],messages:[]},errors:[]}}const _={strength:1,message:"Password strength: Weak",tooLow:"The password strength is too low. Please use a stronger password."},e="admin/security/users/EditForm/field/users/item/1/schema",ht={title:"Chrome/Fields/ConfirmedPasswordField",component:f,decorators:[P],parameters:{chrome:{path:"/security/users/EditForm/field/users/item/1/edit",responses:{[e]:{body:n({showOnClick:!0})},[w]:{body:_}}},docs:{description:{component:"The framework's ConfirmedPasswordField on a member's edit form: a new password and its confirmation, behind a Change Password button for a saved member, with the current password first on the member's own profile. A new member's form shows the inputs at once and sets a random password when they are left empty."}}},args:{schemaUrl:e,headless:!0}},s={},m={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,currentPassword:!0})}}}},play:async({canvasElement:r})=>{(await d(()=>r.querySelector("button[aria-expanded]"),"the Change Password button")).click()}},a={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!1})}}}},play:async({canvasElement:r})=>{const t=await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password"),"the password input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(t,"secret"),t.dispatchEvent(new Event("input",{bubbles:!0})),await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password_strength")?.textContent?!0:null,"the strength message")}},i={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,open:!0,message:{value:"Passwords don't match",type:"validation"}})}}}}},Ft=["ChangePassword","MyProfile","NewMember","PasswordsDontMatch"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            currentPassword: true
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('button[aria-expanded]'), 'the Change Password button')).click();
  }
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: false
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = await waitFor(() => canvasElement.querySelector<HTMLInputElement>('#Form_ItemEditForm_Password__Password'), 'the password input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'secret');
    input.dispatchEvent(new Event('input', {
      bubbles: true
    }));
    await waitFor(() => canvasElement.querySelector('#Form_ItemEditForm_Password__Password_strength')?.textContent ? true : null, 'the strength message');
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            open: true,
            message: {
              value: "Passwords don't match",
              type: 'validation'
            }
          })
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};export{s as ChangePassword,m as MyProfile,a as NewMember,i as PasswordsDontMatch,Ft as __namedExportsOrder,ht as default};
