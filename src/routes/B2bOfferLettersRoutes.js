/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const bOfrLtrCtrl = require('../controllers/B2bOfferLettersCtrl');

module.exports.controller = (app) => {

  app.get('/', bOfrLtrCtrl.apiServerStatus);
  
  app.post('/ctpb2b/v1/eusr/ofrltr/create', bOfrLtrCtrl.postB2bOfrLtrCreate);
  app.post('/ctpb2b/v1/eusr/ofrltrs/list', bOfrLtrCtrl.getB2bOfrLtrsList);
  app.put('/ctpb2b/v1/eusr/ofrltr/status/update/:recordId', bOfrLtrCtrl.putB2bOfrLtrStatusUpdate);
  app.put('/ctpb2b/v1/eusr/ofrltr/update/case/:recordId', bOfrLtrCtrl.putB2bOfrLtrCaseUpdate);
  app.get('/ctpb2b/v1/eusr/ofrltr/stslcs/list/:recordId', bOfrLtrCtrl.getB2bOfrLtrStsLfcsList);
  app.put('/ctpb2b/v1/eusr/ofrltr/olpaprvd/update/:recordId', bOfrLtrCtrl.putB2bOlpAprvUpdate);
  app.put('/ctpb2b/v1/eusr/ofrltr/update/priority/:recordId', bOfrLtrCtrl.putB2bOlPriorityUpdate);
  app.post('/ctpb2b/v1/eusr/ofrltr/template/count', bOfrLtrCtrl.postB2bOfrlTempCount);
  app.delete('/ctpb2b/v1/eusr/ofrltr/delete/:recordId', bOfrLtrCtrl.putB2bOfrLtrDelete);

};