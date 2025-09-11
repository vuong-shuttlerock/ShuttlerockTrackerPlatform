import  React, {useState, useEffect} from 'react';
import {useAppSelector, useAppDispatch} from "../../store/hook"
import { Table, } from 'antd';
import {handleGetLogs, setCurrent, toogleNote, setAction, setTrackingDate} from '../../store/logs/action'
import type { ColumnsType, TableProps, } from 'antd/es/table';
import TrackingDate from './tarckingDate';

export interface IAppProps {
}

export interface Log {
    id: string
    hours: Number,
    numberOfProject: Number,
    createdAt: Date,
    trackingDate: Date,
   
}
export interface TempLog{
  id: string
  started: Date,
  ended: Date,
  hours: string,
  name: string,
  region: string,
  status: string,
}
const dateOptions:any = {  year: 'numeric', month: 'short', day: 'numeric' };
export default function HistoryLogAnt (props: IAppProps) {
    const dispatch = useAppDispatch();
    const [pagination, setPagination] = useState<any>(10)
    //get data from redux store
   
    const logsData = useAppSelector(state => state.logs.data);
    const tempLogs = useAppSelector(state => state.logs.temp);
    console.log("historyLogAnt");
    console.log(tempLogs);
    


    const columns: ColumnsType<TempLog> = [
        {
            title: '#',
            dataIndex: "id",
            render: (item, record, index) => (index +1).toString().padStart(2, "0"),
            
        },
        // {
        //     title: 'Tracking Date',
        //     dataIndex: 'trackingDate',
        //     render: (item, record, index) => new Date(item).toLocaleDateString('en-US',dateOptions),
        //     filters: logsData.map((value:any)=> ({value: value.trackingDate, text: new Date(value.trackingDate).toDateString()})),
        //     onFilter: (value: any, record) => record.trackingDate === value,
        //     width: '30%',
        //     sorter: (a:any, b:any) => new Date(a.trackingDate).getTime() - new Date (b.trackingDate).getTime(),
        //   },
        // {
        //     title: 'Number of Project',
        //     dataIndex: 'numberOfProjects',
        //     width: '20%',
        //     sorter: (a:any, b:any) => a.numberOfProjects  - b.numberOfProjects ,
        // },
        {
            title: 'Created Date',
            dataIndex: 'started',
            width: '15%',
            render: (item, record, index) => new Date(item).toLocaleDateString("en-US", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })
        },
        {
            title: 'Trello Card Name',
            dataIndex: 'TrelloCardName',
            width: '30%',
            render: (item, record, index) => record.name,
        },
          {
            title: 'Region',
            dataIndex: 'region',
            width: '15%',
            render: (item, record, index) => item.toUpperCase(),
            // filters: logsData.map((value:any)=> ({value: value.trackingDate, text: new Date(value.trackingDate).toDateString()})),
            //  filters: tempData.map((value:any) => ({value: value.name, text: value.name})),
            // onFilter: (value: any, record) => record.trackingDate === value,
            // sorter: (a:any, b:any) => new Date(a.trackingDate).getTime() - new Date (b.trackingDate).getTime(),
          },
        {
            title: 'Status',
            dataIndex: 'status',
            width: '15%',
            render: (item, record, index) => item.toUpperCase(),
        },
        {
            title: 'Started',
            dataIndex: 'started',
            width: '10%',
            render: (item, record, index) => new Date(item).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              }),
        },
        {
            title: 'Ended',
            dataIndex: 'ended',
            width: '10%',
            render: (item, record, index) => new Date(item).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              }),
        },
        {
            title: 'Hours',
            dataIndex: 'hours',
            width: '20%',
            sorter: (a:any, b:any) => a.hours - b.hours,
        },
      ];
      
    // automatically retrieve logsData once the component mounts.
    //   useEffect(()=>{
    //     dispatch(handleGetLogs());
       
    // }, [])

    //hanle update
    const handleUpdate = (e:any, record:any)=>{
        dispatch(setCurrent(record)); // set the current.
        dispatch(setAction({type: "Update", id: record.id})) // set action to update.
        dispatch(setTrackingDate(record.trackingDate)) // store trackingDate of the table.
    }

    const onChange: TableProps<Log>['onChange'] = (pagination, filters, sorter, extra) => {
   
      setPagination(pagination.pageSize)
    };
  return (
    <div>       
        <Table columns={columns} dataSource={tempLogs}  pagination={{ pageSize: pagination }} scroll={{ x: 700,}}  onChange={onChange}
        rowKey={record=>record.id}
            onRow={(record, rowIndex) => {
                return {
                  onClick: event => {handleUpdate(event, record)}, //click row
                
                };
              }}
        />
    </div>
  );
}
