/*global QUnit*/

sap.ui.define([
	"project1/controller/Z_PROJECT_1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Z_PROJECT_1 Controller");

	QUnit.test("I should test the Z_PROJECT_1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
