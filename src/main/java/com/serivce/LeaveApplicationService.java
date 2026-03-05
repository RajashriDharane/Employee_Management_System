package com.serivce;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.entity.LeaveApplication;
import com.repository.LeaveApplicationRepository;

@Service
public class LeaveApplicationService {

    @Autowired
    LeaveApplicationRepository lresp;

    
    public String applyForLeave(LeaveApplication l) {
        l.setStatus("pending");
        lresp.save(l);
        return "Wait for leave approval or rejection";
    }

     public List<LeaveApplication> findAllLeaveDetails() {
        return lresp.findAll();
    }

    
     public List<LeaveApplication> findByEid(int eid) {
    	    return lresp.findByEid(eid);
    	}
   
    public String cancelLeave(int id) {
        lresp.deleteById(id);
        return "Leave deleted successfully";
    }

    
    public LeaveApplication updateLeave(int id, LeaveApplication updatedLeave) {

        Optional<LeaveApplication> optionalLeave = lresp.findById(id);

        if (optionalLeave.isPresent()) {
            LeaveApplication existingLeave = optionalLeave.get();

            existingLeave.setFromdate(updatedLeave.getFromdate());
            existingLeave.setTodate(updatedLeave.getTodate());
            existingLeave.setReason(updatedLeave.getReason());

            return lresp.save(existingLeave);
        }
        return null;
    }

   
    public LeaveApplication updateLeaveStatus(int leaveid, String action) {

        Optional<LeaveApplication> optionalLeave = lresp.findById(leaveid);

        if (optionalLeave.isPresent()) {
            LeaveApplication leave = optionalLeave.get();

            
            if (action.equalsIgnoreCase("approve")) {
                leave.setStatus("approved");
            } else if (action.equalsIgnoreCase("reject")) {
                leave.setStatus("rejected");
            }

            return lresp.save(leave);
        }
        return null;
    }
}
