/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const async = require('async');

const bOfrLtrDao = require('../../daos/B2bOfferLettersDaos');
const SetRes = require('../../SetRes');
const logger = require('../../lib/logger');

const getB2OfrltrsListWithAsync = (matchQuery, countQuery, reqBody, callback) => {
  async.parallel([
    function (cb1) {
      bOfrLtrDao.getB2bOfrLtrsList(matchQuery, reqBody, (resObj1) => {
        cb1(null, resObj1.resData.result);
      });
    },
    function (cb2) {
      bOfrLtrDao.petitionsAggregateQuery(countQuery, (resObj2) => {
        cb2(null, resObj2.resData.result);
      });
    },
  ], function (err, result) {
    if (err) {
      logger.error('There was an Un-known Error occured in daos/B2bOfferLettersSrvcImpl.js' + 'at getB2OfrltrsListWithAsync:' + err);
    }
    let resArr = {}
    if (result) {
      resArr = { ofrLtrsListCount: result[0].ofrLtrsListCount, ofrLtrsList: result[0].ofrLtrsList, ofrLtrsCountByStatus: result[1] }
    } else {
      resArr = { ofrLtrsListCount: result[0].ofrLtrsListCount, ofrLtrsList: result[0].ofrLtrsList, ofrLtrsCountByStatus: result[1] };
    }
    callback(SetRes.successRes(resArr));
  });
}

module.exports = {
  getB2OfrltrsListWithAsync
};
