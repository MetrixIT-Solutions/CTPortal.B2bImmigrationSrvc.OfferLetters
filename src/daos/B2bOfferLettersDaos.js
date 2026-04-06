/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const { uniq } = require('../consts/B2bOfferLettersConsts.json');
const B2bOfferLetters = require('../schemas/B2bOfferLetters');
const B2bOfferLettersStsLcs = require('../schemas/B2bOfferLettersStsLcs');

const commonCreateFunc = (createObj, callback) => {
  createObj.save().then((resObj) => {
    if (resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const sf = SetRes.createFailed({});
      callback(sf);
    }
  }).catch((error) => {
    if (error.keyPattern && error.keyPattern.oId) {
      logger.error('Uniqueness(Petition Id) Error in daos/B2bOfferLettersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq.olErr);
      callback(err);
    } else if (error.keyPattern && error.keyPattern.olcNum) {
      logger.error('Uniqueness(Petition Case Number) Error in daos/B2bOfferLettersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq.olcNumErr);
      callback(err);
    } else {
      logger.error('Un-known Error in daos/B2bOfferLettersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.unKnownErr({});
      callback(err);
    }
  });
}

const getB2bOfrLtrsList = (query, body, callback) => {
  const { pgNum, limit } = body;
  let resultObj = { ofrLtrsListCount: 0, ofrLtrsList: [] };
  B2bOfferLetters.find(query).skip((pgNum - 1) * limit).limit(limit).sort({ priority: 1, uDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      ofrLtrsTotalCount(query, resObj, callback);
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bOfferLettersDaos.js, at getB2bOfrLtrsList:' + error);
    const err = SetRes.unKnownErr(resultObj);
    callback(err);
  });
}

const petitionsAggregateQuery = (query, callback) => {
  B2bOfferLetters.aggregate(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bOfferLettersDaos.js, at petitionsAggregateQuery:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const updateB2bOfrLtr = (query, updateObj, callback) => {
  B2bOfferLetters.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    if (error.keyPattern && error.keyPattern.oId) {
      logger.error('Uniqueness(Offer Letter Id) Error in daos/B2bOfferLettersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq.ptnErr);
      callback(err);
    } else if (error.keyPattern && error.keyPattern.olcNum) {
      logger.error('Uniqueness(Offer Letter Case Number) Error in daos/B2bOfferLettersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq.pcNumErr);
      callback(err);
    } else {
      logger.error('Un-known Error in daos/B2bOfferLettersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.unKnownErr({});
      callback(err);
    }
  });
}

const getB2bOfrLtrStsLfcsList = (query, callback) => {
  B2bOfferLettersStsLcs.find(query).sort({ cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bOfferLettersDaos.js, at getB2bOfrLtrStsLfcsList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

module.exports = {
  commonCreateFunc, getB2bOfrLtrsList, petitionsAggregateQuery, updateB2bOfrLtr, getB2bOfrLtrStsLfcsList
};

const ofrLtrsTotalCount = (query, resObj, callback) => {
  let resultObj = { ofrLtrsListCount: resObj.length, ofrLtrsList: resObj };
  B2bOfferLetters.countDocuments(query).then((resultCount) => {
    if (resultCount) {
      resultObj = { ofrLtrsListCount: resultCount, ofrLtrsList: resObj };
      const result = SetRes.successRes(resultObj);
      callback(result);
    } else {
      const result = SetRes.successRes(resultObj);
      callback(result);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bOfferLettersDaos.js, at ofrLtrsTotalCount:' + error);
    const result = SetRes.successRes(resultObj);
    callback(result);
  });
}