sap.ui.define([
    "sap/ui/core/mvc/Controller",
     'sap/ui/model/json/JSONModel'
], function (Controller,JSONModel) {
    return Controller.extend("project1.controller.View2", {
        onInit(){
         var oModel = new JSONModel(sap.ui.require.toUrl("project1/controller/data.json"));
            this.getView().setModel(oModel,"stockModel");
        },
        onBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView1");
        }
    });
});
