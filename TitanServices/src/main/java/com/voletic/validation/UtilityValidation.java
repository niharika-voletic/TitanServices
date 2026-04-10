package com.voletic.validation;

import org.springframework.stereotype.Service;

import java.util.HashMap;

@Service
public class UtilityValidation {

    public HashMap<String, Object> validate(HashMap<String, Object> fieldsMap) {
        HashMap<String, Object> response = new HashMap<String, Object>();
        try {
            response.put("status", false);
            for(String key : fieldsMap.keySet()) {
                String value = fieldsMap.get(key)==null?"":fieldsMap.get(key).toString();
                if(value==null || value.trim().isEmpty()) {
                    response.put("status", true);
                    response.put("message", key+" Can not be null or empty");
                    break;
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response;
    }

}
