/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const bOfrLtrsFlwUpCtrl = require('../controllers/B2bOfrLtrsFlwUpsCtrl');

module.exports.controller = (app) => {

  app.post('/ctpb2b/v1/eusr/ofrLtrs/followup/create', bOfrLtrsFlwUpCtrl.postB2bOfrLtrsFlwupCreate);
  app.get('/ctpb2b/v1/eusr/ofrLtrs/followups/list/:ol', bOfrLtrsFlwUpCtrl.getB2bOfrLtrsFlwupsList);
  app.put('/ctpb2b/v1/eusr/ofrLtrs/followup/update/:recordId', bOfrLtrsFlwUpCtrl.putB2bOfrLtrsFlwupUpdate);

};
